# PC Builder — Portable EXE สำหรับ Windows

ตั้งค่าให้ GitHub Actions สร้างโปรแกรม Windows แบบ Portable (x64) ให้อัตโนมัติ โดยไม่ต้องติดตั้ง Node.js หรือสั่ง build บนคอมพิวเตอร์ของผู้ใช้

## วิธีดาวน์โหลดไฟล์ EXE

1. เข้าแท็บ **Actions** ของ repository
2. เลือก workflow ชื่อ **Build PC Builder Portable EXE**
3. กด **Run workflow** แล้วกดปุ่มสีเขียว **Run workflow**
4. รอให้สถานะงานเป็นเครื่องหมายถูกสีเขียว
5. เปิดรายการ workflow run ที่สำเร็จ
6. เลื่อนลงไปที่ **Artifacts** แล้วดาวน์โหลด **PC-Builder-Windows-Portable**
7. แตก ZIP แล้วเปิดไฟล์ .exe ได้ทันที

## หมายเหตุ

- เป็นไฟล์ Portable EXE สำหรับ Windows 10/11 แบบ 64-bit ไม่ใช่ตัวติดตั้ง
- เกมเปิดผ่าน localhost ภายในแอป เพื่อให้เว็บแคมทำงานได้ใน secure context
- ต้องอนุญาตสิทธิ์กล้องใน Windows
- ต้องเชื่อมต่ออินเทอร์เน็ตเพื่อโหลด MediaPipe และ Google Fonts จาก CDN ตามที่เว็บเกมเดิมใช้อยู่
- ไฟล์เกมเดิม `index.html`, `style.css`, `app.js` ไม่ได้ถูกแก้ไข
