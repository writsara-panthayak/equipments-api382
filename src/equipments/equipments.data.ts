export type Equipment = {
  id: number;
  name: string;
  type: string;
  status: string;
  pricePerDay: number;
  year: number;
};

export const equipments: Equipment[] = [
  { id: 1, name: 'กล้อง Canon EOS', type: 'camera', status: 'available', pricePerDay: 500, year: 2562 },
  { id: 2, name: 'โน้ตบุ๊ก Dell XPS', type: 'laptop', status: 'borrowed', pricePerDay: 300, year: 2565 },
  { id: 3, name: 'เซนเซอร์วัดอุณหภูมิ', type: 'sensor', status: 'available', pricePerDay: 50, year: 2564 },
  { id: 4, name: 'โปรเจกเตอร์ Epson', type: 'projector', status: 'repair', pricePerDay: 200, year: 2560 },
  { id: 5, name: 'กล้อง Sony A7', type: 'camera', status: 'available', pricePerDay: 700, year: 2566 },
  { id: 6, name: 'โน้ตบุ๊ก MacBook Air', type: 'laptop', status: 'available', pricePerDay: 400, year: 2567 },
  { id: 7, name: 'เซนเซอร์ความชื้น', type: 'sensor', status: 'borrowed', pricePerDay: 40, year: 2563 },
  { id: 8, name: 'โปรเจกเตอร์ BenQ', type: 'projector', status: 'available', pricePerDay: 250, year: 2566 },
  { id: 9, name: 'กล้อง GoPro', type: 'camera', status: 'repair', pricePerDay: 350, year: 2564 },
  { id: 10, name: 'โน้ตบุ๊ก Lenovo ThinkPad', type: 'laptop', status: 'available', pricePerDay: 300, year: 2565 },
];