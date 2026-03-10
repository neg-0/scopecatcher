import fs from 'fs';
import path from 'path';
import { ChangeOrder } from './types';

const DB_FILE = path.join(process.cwd(), 'db.json');

function initDb() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify([], null, 2));
  }
}

export async function getOrders(): Promise<ChangeOrder[]> {
  initDb();
  const data = fs.readFileSync(DB_FILE, 'utf8');
  return JSON.parse(data);
}

export async function saveOrder(order: ChangeOrder): Promise<void> {
  const orders = await getOrders();
  const existing = orders.findIndex((o) => o.id === order.id);
  if (existing > -1) {
    orders[existing] = order;
  } else {
    orders.push(order);
  }
  fs.writeFileSync(DB_FILE, JSON.stringify(orders, null, 2));
}

export async function getOrder(id: string): Promise<ChangeOrder | undefined> {
  const orders = await getOrders();
  return orders.find((o) => o.id === id);
}
