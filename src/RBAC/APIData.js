export const roles = {
  admin: [
    'manage_users',
    'configure_settings',
    'view_all_reports',
    'manage_products',
  ],
  seller: [
    'manage_products',
    'view_own_sales_reports',
    'manage_customer_inquiries',
  ],
  customer: ['browse_products', 'place_orders', 'view_order_history'],
};
