# Deadline Dashboard: คู่มือสำหรับมือใหม่

Deadline Dashboard เป็นเว็บบันทึกงานที่ใช้ไฟล์ HTML, CSS และ JavaScript
พร้อม Cloudflare Pages Functions สำหรับจัดเก็บงานและงานย่อยลง Cloudflare D1

โครงสร้างสำคัญ:

- `index.html` — หน้าแรกและหน้าเข้าสู่ระบบ
- `dashboard.html` — หน้า Dashboard สำหรับดูงานและโหมด Preview
- `script.js` — การทำงานของหน้าเว็บและเรียก API
- `style.css` — การตกแต่งหน้าเว็บ
- `functions/api/tasks.js` และ `functions/api/tasks/[id].js` — API งาน
- `migrations/` — คำสั่งสร้างและปรับปรุงตารางฐานข้อมูล
- `wrangler.toml` — การตั้งค่าเชื่อมต่อ Cloudflare D1

## ส่วนที่ 1: สิ่งที่ต้องเตรียม

1. ติดตั้ง Node.js เวอร์ชันที่รองรับ Wrangler จาก <https://nodejs.org/>
2. สมัครบัญชี GitHub
3. สมัครบัญชี Cloudflare
4. มี Git ติดตั้งในเครื่องสำหรับส่งโค้ดขึ้น GitHub

ตรวจสอบว่า Node.js และ Git ทำงานได้ใน Terminal หรือ PowerShell:

```powershell
node --version
npm --version
git --version
```

ถ้า Terminal แสดงเลขเวอร์ชันได้ แปลว่าพร้อมใช้

## ส่วนที่ 2: เปิดโปรเจกต์บนเครื่อง

เปิด Terminal หรือ PowerShell แล้วเข้าโฟลเดอร์โปรเจกต์:

```powershell
cd C:\Users\<ชื่อผู้ใช้>\Documents\GitHub\Deadline-db
```

หรือเปิดโฟลเดอร์โปรเจกต์ใน VS Code แล้วกดเมนู
**Terminal > New Terminal**

## ส่วนที่ 3: สร้างฐานข้อมูล D1 บน Cloudflare

1. เข้าสู่ <https://dash.cloudflare.com/>
2. เปิดเมนู **Storage & Databases**
3. เลือก **D1**
4. กด **Create database**
5. ตั้งชื่อฐานข้อมูลเป็น `deadline-db`
6. กดสร้างฐานข้อมูล
7. ในหน้าฐานข้อมูล คัดลอกค่า **Database ID**

เปิดไฟล์ `wrangler.toml` แล้วแทนที่ข้อความ
`REPLACE_WITH_D1_DATABASE_ID` ด้วย Database ID ที่คัดลอกมา

ตัวอย่างรูปแบบไฟล์:

```toml
[[d1_databases]]
binding = "DB"
database_name = "deadline-db"
database_id = "คัดลอก Database ID ตรงนี้"
migrations_dir = "migrations"
```

ห้ามคงคำว่า `REPLACE_WITH_D1_DATABASE_ID`ไว้ในไฟล์

## ส่วนที่ 4: สร้างตารางและข้อมูลตัวอย่าง

Wrangler จะอ่านไฟล์ migration แล้วสร้างตาราง `tasks`,
ตาราง `task_subtasks` และข้อมูลตัวอย่าง

เข้าสู่ระบบ Cloudflare ก่อนใช้งานครั้งแรก:

```powershell
npx wrangler login
```

เบราว์เซอร์จะเปิดหน้าสำหรับอนุญาต จากนั้นกลับมาที่ Terminal

นำ migration ไปใช้กับฐานข้อมูลบน Cloudflare:

```powershell
npx wrangler d1 migrations apply deadline-db --remote
```

ถ้า Console ถามว่าจะสร้าง migration table ให้เลือกยืนยันตามคำสั่ง

## ส่วนที่ 5: ส่งโค้ดขึ้น GitHub

ถ้าโปรเจกต์ยังไม่อยู่ใน GitHub ให้สร้าง Repository ใหม่บน GitHub
แล้วรันคำสั่งต่อไปนี้ในโฟลเดอร์โปรเจกต์:

```powershell
git add .
git commit -m "Create Deadline Dashboard"
git branch -M main
git remote add origin https://github.com/<ชื่อผู้ใช้>/<ชื่อ-repository>.git
git push -u origin main
```

แทนที่ `<ชื่อผู้ใช้>` และ `<ชื่อ-repository>` ด้วยค่าจริง
ถ้า Repository มีการ commit อยู่แล้ว ให้กด **Upload** หรือใช้ Git ตามปกติ
โดยไม่ต้องรัน `git remote add origin` ซ้ำ

คำสั่งตรวจว่าเชื่อม GitHub อยู่หรือไม่:

```powershell
git remote -v
```

## ส่วนที่ 6: Deploy ด้วย Cloudflare Pages

1. เปิด <https://dash.cloudflare.com/>
2. ไปที่ **Workers & Pages**
3. กด **Create**
4. เลือก **Pages**
5. เลือก **Connect to Git**
6. เชื่อม GitHub แล้วเลือก Repository ของ Deadline Dashboard
7. ตั้งค่า Build:
   - Production branch: `main`
   - Framework preset: `None`
   - Build command: เว้นว่าง
   - Build output directory: `.`
8. กด **Save and Deploy**

จากนั้นเพิ่มการเชื่อม D1 เข้า Cloudflare Pages:

1. เปิด Pages project ที่สร้าง
2. ไปที่ **Settings**
3. เลือก **Bindings**
4. ภายใต้ **D1 database bindings** กด **Add binding**
5. ตั้งชื่อ binding เป็น `DB`
   ค่าตรงนี้ต้องเป็น `DB` เท่านั้น เพราะโค้ด API ใช้ `env.DB`
6. เลือกฐานข้อมูล `deadline-db`
7. บันทึกการตั้งค่า
8. กลับไปที่ **Deployments** แล้วกด redeploy เวอร์ชันล่าสุด

โปรเจกต์ Cloudflare Pages ใช้ชื่อ `deadline-db` โดเมน
`www.dead2line.com` และ `deadline-db.pages.dev` จะเปลี่ยนเส้นทางไป
`https://dead2line.com` เพื่อให้ทุกคนใช้โดเมนและ session เดียวกัน
URL ที่มีรหัส deployment เช่น `https://<hash>.deadline-db.pages.dev`
เป็น URL ของ deployment รอบนั้น และไม่ได้เปลี่ยนไปตาม production รอบใหม่

เปิด URL ด้วยโปรโตคอล HTTPS จากนั้นหน้าเว็บควรโหลดงานจาก `/api/tasks`

> GitHub Pages ไม่สามารถรัน Cloudflare Pages Functions หรือเชื่อม Cloudflare D1
> จึงต้อง Deploy โปรเจกต์นี้ผ่าน Cloudflare Pages

## ส่วนที่ 7: ทดสอบการใช้งาน

1. เปิด URL ของ Cloudflare Pages
2. กด **+ Add**
3. ใส่ชื่องาน เช่น `ส่งงานวิชา Web`
4. เลือกหมวดหมู่และวัน Deadline
5. ใส่งานย่อยทีละบรรทัดในช่อง **Sub progress**
6. กด **Save**

ทดสอบฟังก์ชันพื้นฐาน:

- เปลี่ยนสถานะงานด้วยเมนูสามจุด
- แก้ไขหรือลบงาน
- ติ๊กงานย่อยที่เสร็จแล้ว
- ค้นหาและเรียงลำดับตามวัน Deadline

API สำหรับดูงานทั้งหมดอยู่ที่ `/api/tasks`

## SEO การแชร์ และการติดตั้งแอป

- หน้าแรกกำหนด title และ description สำหรับการค้นหา พร้อมภาพแชร์ขนาด 1200×630 ที่ `assets/deadline-share.png`
- ใช้โดเมนโครงการที่เชื่อมกับ Cloudflare Pages (`dead2line.com`) เป็น URL หลักของภาพ `og:image` และ `twitter:image` ใน `index.html`
- ติดตั้ง Deadline ได้จาก **Settings > Install app** เมื่อเปิดเว็บผ่าน HTTPS; หากเบราว์เซอร์ไม่แสดงหน้าต่างติดตั้ง ให้เลือก **Install app** หรือ **Add to Home Screen** จากเมนูเบราว์เซอร์
- `manifest.webmanifest` กำหนดชื่อและไอคอนแอป ส่วน `service-worker.js` เตรียมไฟล์หน้าเว็บสำหรับเปิดแบบออฟไลน์
- ไอคอนส่วนติดต่อผู้ใช้ใช้ไฟล์จาก [Lucide v1.85.0](https://lucide.dev/icons) ใน `assets/icons/`; เก็บไว้ในโปรเจกต์เพื่อให้ทำงานแบบออฟไลน์ และดูเงื่อนไขการใช้งานได้ที่ `assets/icons/LICENSE.txt`
- รองรับ English และภาษาไทย โดยเริ่มต้นเป็น English; เปลี่ยนได้ที่ **Settings > Language** ภาษาจะซิงก์กับบัญชีเมื่อเข้าสู่ระบบ และบันทึกในเบราว์เซอร์สำหรับโหมด Preview

### Preview และบัญชีผู้ใช้

- เปิด Dashboard ได้โดยไม่ต้องลงชื่อเข้าใช้ เพื่อทดลองดูตัวอย่างและใช้งานแบบ Preview
- เพิ่ม แก้ไข ลบงาน และติ๊กงานย่อยใน Preview ได้ แต่การเปลี่ยนแปลงอยู่ในหน่วยความจำชั่วคราวและหายเมื่อ Refresh
- กด **Sign in / Sign up** เพื่อเข้าสู่ระบบหรือสร้างบัญชีใหม่
- เมื่อเข้าสู่ระบบ งานจะถูกบันทึกลง D1 และแยกตามบัญชีผู้ใช้
- API งานจริงยังต้องมี session ที่เข้าสู่ระบบแล้ว จึงจะอ่านหรือแก้ไขข้อมูลได้

## ส่วนที่ 8: รันบนเครื่องเพื่อพัฒนา

ก่อนรันครั้งแรก ให้สร้างฐานข้อมูล local และนำ migration เข้าไป:

```powershell
npx wrangler d1 migrations apply deadline-db --local
```

เริ่มหน้าเว็บพร้อม Pages Functions:

```powershell
npx wrangler pages dev .
```

Terminal จะแสดง URL ปกติจะอยู่ที่ `http://localhost:8788`
เปิด URL นั้นในเบราว์เซอร์

ห้ามเปิด `dashboard.html` โดยดับเบิลคลิกหรือใช้ URL `file://`
เพราะหน้าเว็บต้องเรียก API จาก `npx wrangler pages dev .`

ทุกครั้งที่แก้ไฟล์ในโค้ด ให้บันทึกไฟล์
จากนั้น Refresh หน้าเว็บในเบราว์เซอร์

## แก้ปัญหาเบื้องต้น

### ข้อความว่า binding `DB` ไม่พบ

กลับไปที่ Pages project > **Settings** > **Bindings**
แล้วเพิ่ม D1 binding ชื่อ `DB` และเลือกฐานข้อมูล `deadline-db`
จากนั้น Redeploy ใหม่

### หน้าเว็บแสดง Loading หรือ API error

- ตรวจว่าใช้ URL จาก Cloudflare Pages หรือ local server
- ตรวจว่า migration ถูก apply ไปที่ remote หรือ local แล้ว
- เปิด `/api/tasks` เพื่อดูว่ามี response กลับมาหรือไม่

### ข้อความ migration ใช้ Database ที่ไม่พบ

ตรวจให้แน่ใจว่า:

- ชื่อฐานข้อมูลใน Cloudflare คือ `deadline-db`
- `database_id` ใน `wrangler.toml` เป็น Database ID จริง
- มีการบันทึกไฟล์ `wrangler.toml`

### Push โค้ดขึ้น GitHub ไม่สำเร็จ

ตรวจว่า Remote ถูกต้องด้วย:

```powershell
git remote -v
```

ตรวจว่าลงชื่อผู้ใช้ Git แล้ว:

```powershell
git config --global user.name "ชื่อของคุณ"
git config --global user.email "อีเมล-GitHub"
```
