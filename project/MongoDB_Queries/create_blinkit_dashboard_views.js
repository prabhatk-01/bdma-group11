// Run in mongosh connected to the existing Atlas Cluster0.
// Creates only missing views in blinkit_group_project; does not change source data.
const gdb = db.getSiblingDB('blinkit_group_project');
const roundRatio = (n, d, factor = 100) => ({ $cond: [
  { $gt: [d, 0] }, { $round: [{ $multiply: [{ $divide: [n, d] }, factor] }, 2] }, null
] });
const delivery = { $lookup: { from: 'delivery_performance', localField: 'order_id', foreignField: 'order_id', as: 'delivery' } };
const feedback = { $lookup: { from: 'customer_feedback', localField: 'order_id', foreignField: 'order_id', as: 'feedback' } };
const orderFields = { $set: {
  status: { $arrayElemAt: ['$delivery.delivery_status', 0] },
  validFeedback: { $filter: { input: '$feedback', as: 'f', cond: { $eq: ['$$f.customer_id', '$customer_id'] } } }
} };
const ratingField = { $set: { rating: { $avg: '$validFeedback.rating' }, validDelivery: { $and: [
  { $eq: [{ $size: '$delivery' }, 1] },
  { $in: ['$status', ['On Time', 'Slightly Delayed', 'Significantly Delayed']] }
] } } };
function ensureView(name, source, pipeline) {
  const existing = gdb.getCollectionInfos({ name });
  if (existing.length) {
    if (existing[0].type !== 'view') throw new Error(name + ' exists but is not a view. No overwrite performed.');
    print('Already exists (unchanged): ' + name);
    return;
  }
  const result = gdb.createView(name, source, pipeline);
  if (!result.ok) throw new Error(JSON.stringify(result));
  print('Created: ' + name);
}
ensureView('vw_delivery_customer_satisfaction', 'orders', [
  delivery, feedback, orderFields, ratingField,
  { $match: { validDelivery: true } },
  { $group: { _id: '$status', total_orders: { $sum: 1 }, rated_orders: { $sum: { $cond: [{ $isNumber: '$rating' }, 1, 0] } }, average_rating: { $avg: '$rating' } } },
  { $project: { _id: 0, delivery_status: '$_id', total_orders: 1, rated_orders: 1, average_rating: { $round: ['$average_rating', 2] } } },
  { $sort: { delivery_status: 1 } }
]);
ensureView('vw_integrated_business_analysis', 'orders', [
  delivery, feedback,
  { $lookup: { from: 'order_items', localField: 'order_id', foreignField: 'order_id', as: 'items' } },
  orderFields, ratingField,
  { $group: {
    _id: { $dateTrunc: { date: '$order_date', unit: 'month' } },
    total_orders: { $sum: 1 }, units_sold: { $sum: { $sum: '$items.quantity' } },
    matched_orders: { $sum: { $cond: ['$validDelivery', 1, 0] } },
    delayed_orders: { $sum: { $cond: [{ $and: ['$validDelivery', { $in: ['$status', ['Slightly Delayed', 'Significantly Delayed']] }] }, 1, 0] } },
    rated_orders: { $sum: { $cond: [{ $isNumber: '$rating' }, 1, 0] } }, average_rating: { $avg: '$rating' }
  } },
  { $lookup: { from: 'inventory', let: { start: '$_id' }, pipeline: [
    { $match: { $expr: { $and: [
      { $eq: [{ $type: '$date' }, 'date'] }, { $gte: ['$date', '$$start'] },
      { $lt: ['$date', { $dateAdd: { startDate: '$$start', unit: 'month', amount: 1 } }] },
      { $isNumber: '$stock_received' }, { $isNumber: '$damaged_stock' }
    ] } } },
    { $group: { _id: null, stock_received: { $sum: '$stock_received' }, damaged_stock: { $sum: '$damaged_stock' }, inventory_records: { $sum: 1 } } }
  ], as: 'inv' } },
  { $lookup: { from: 'marketing_performance', let: { start: '$_id' }, pipeline: [
    { $match: { $expr: { $and: [{ $gte: ['$date', '$$start'] }, { $lt: ['$date', { $dateAdd: { startDate: '$$start', unit: 'month', amount: 1 } }] }] } } },
    { $group: { _id: null, marketing_spend: { $sum: '$spend' }, marketing_revenue: { $sum: '$revenue_generated' }, conversions: { $sum: '$conversions' } } }
  ], as: 'mkt' } },
  { $unwind: { path: '$inv', preserveNullAndEmptyArrays: true } },
  { $unwind: { path: '$mkt', preserveNullAndEmptyArrays: true } },
  { $project: {
    _id: 0, month: { $dateToString: { format: '%Y-%m', date: '$_id' } },
    total_orders: 1, units_sold: 1, matched_orders: 1, delayed_orders: 1, rated_orders: 1,
    delay_rate: roundRatio('$delayed_orders', '$matched_orders'), average_rating: { $round: ['$average_rating', 2] },
    stock_received: { $ifNull: ['$inv.stock_received', null] }, damaged_stock: { $ifNull: ['$inv.damaged_stock', null] },
    inventory_records: { $ifNull: ['$inv.inventory_records', 0] }, inventory_data_available: { $gt: [{ $ifNull: ['$inv.inventory_records', 0] }, 0] },
    damage_rate: roundRatio('$inv.damaged_stock', '$inv.stock_received'),
    marketing_spend: { $round: ['$mkt.marketing_spend', 2] }, marketing_revenue: { $round: ['$mkt.marketing_revenue', 2] },
    conversions: { $ifNull: ['$mkt.conversions', null] }, roas: roundRatio('$mkt.marketing_revenue', '$mkt.marketing_spend', 1)
  } },
  { $sort: { month: 1 } }
]);
// Reuse the integrated view for inventory and marketing comparisons.
// Missing inventory months are excluded, not interpreted as zero stock.
ensureView('vw_demand_inventory', 'vw_integrated_business_analysis', [
  { $match: { inventory_data_available: true } },
  { $project: { _id: 0, month: 1, total_orders: 1, units_sold: 1, stock_received: 1, damaged_stock: 1, inventory_records: 1, damage_rate: 1 } },
  { $sort: { month: 1 } }
]);
ensureView('vw_marketing_demand', 'vw_integrated_business_analysis', [
  { $project: { _id: 0, month: 1, total_orders: 1, marketing_spend: 1, marketing_revenue: 1, conversions: 1, roas: 1 } },
  { $sort: { month: 1 } }
]);
print('Finished. Refresh Data Explorer. Existing data and views were not overwritten.');
print('Check inventory source completeness before using inventory results in the final dashboard.');
ensureView('vw_monthly_demand_delivery','vw_integrated_business_analysis',[
 {$project:{_id:0,month:1,total_orders:1,matched_orders:1,delayed_orders:1,delay_rate:1,rated_orders:1,average_rating:1}},
 {$sort:{month:1}}
]);
