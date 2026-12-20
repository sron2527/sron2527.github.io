# AI BIO WAR LAB — Virtual Drug Discovery Laboratory

เว็บต้นแบบสำหรับงานวิจัยเชิงคำนวณ (computational research) ที่ใช้ข้อมูลวิทยาศาสตร์สาธารณะ แสดงโครงสร้างโมเลกุล 3D และเก็บบันทึกการศึกษาที่ตรวจสอบย้อนกลับได้

## เปิดใช้งาน
- GitHub Pages: https://sron2527.github.io/ai-bio-war-lab/
- เปิด `index.html` ผ่านเว็บเบราว์เซอร์ได้โดยตรง
- ต้องเชื่อมต่ออินเทอร์เน็ตเพื่อโหลด 3Dmol.js, PubChem และ RCSB PDB

## ฟังก์ชันใน V1
- หน้าศูนย์บัญชาการและสถานะระบบ
- ตัวแสดงโครงสร้างโมเลกุล 3D ด้วย 3Dmol.js
- ค้นหาข้อมูลสารจาก PubChem PUG REST
- โหลดโครงสร้างโปรตีนตัวอย่าง 1CRN จาก RCSB PDB
- บันทึกสารและบันทึกการตรวจสอบไว้ใน browser localStorage
- ส่งออกคลังงานวิจัยเป็น JSON และ CSV
- หน้าสถานะ AI และ quality-gate สำหรับเตรียมเชื่อมโมเดลที่ผ่านการตรวจสอบ

## สถาปัตยกรรมเป้าหมาย
1. Frontend: Next.js/React + Three.js หรือ 3Dmol.js
2. API: Python FastAPI
3. Scientific processing: RDKit, DeepChem, PyTorch
4. Database: PostgreSQL และ object storage
5. Public data: PubChem, RCSB PDB, ChEMBL
6. Model registry: เก็บรุ่นโมเดล, model card, validation metrics และ intended-use statement

## สถานะความสามารถ
V1 เป็น frontend prototype ที่เชื่อมข้อมูลสารสาธารณะและโครงสร้าง 3D ได้ ส่วน AI prediction backend ยังไม่ได้เชื่อมต่อ จึงไม่มีการสร้างคะแนนประสิทธิภาพต้านเชื้อหรือผล PASS/FAIL ทางชีววิทยาโดยไม่มีหลักฐาน

## ข้อจำกัดและความปลอดภัย
- โครงสร้าง 1CRN เป็นตัวอย่างโปรตีนเพื่อสาธิตการแสดงผล ไม่ใช่เป้าหมายเชื้อก่อโรค
- ข้อมูลโมเลกุลและโครงสร้างจากฐานข้อมูลสาธารณะไม่ใช่คำแนะนำทางการแพทย์
- ผลคำนวณหรือการทำนายไม่สามารถยืนยันการฆ่าเชื้อ ความปลอดภัย หรือประสิทธิผลในการรักษา
- การพัฒนายาและการทดสอบเชื้อจริงต้องทำภายใต้ผู้เชี่ยวชาญ ห้องปฏิบัติการที่ได้รับอนุญาต และการกำกับดูแลที่เหมาะสม
- localStorage เป็นที่เก็บข้อมูลในเบราว์เซอร์เครื่องเดียว ไม่ใช่ฐานข้อมูลกลางหรือระบบสำรองข้อมูล

## Roadmap
- V1: 3D viewer, PubChem lookup, local archive
- V1.1: backend API, PostgreSQL, provenance records
- V1.2: molecular descriptors และ data-quality pipeline ด้วย RDKit
- V2: เชื่อมโมเดล ML ที่ผ่านการประเมินด้วยชุดทดสอบอิสระ พร้อม uncertainty และ model card
- V2+: รายงานและ workflow สำหรับการทบทวนโดยผู้เชี่ยวชาญและการตรวจสอบในห้องปฏิบัติการ

## แหล่งข้อมูล
- PubChem: https://pubchem.ncbi.nlm.nih.gov/
- PubChem PUG REST: https://pubchem.ncbi.nlm.nih.gov/docs/pug-rest
- RCSB PDB: https://www.rcsb.org/
- ChEMBL: https://www.ebi.ac.uk/chembl/
- 3Dmol.js: https://3dmol.org/
- RDKit: https://www.rdkit.org/
- DeepChem: https://deepchem.io/


## V1.1 — Pathogen Intelligence Atlas

The web prototype now includes a public-reference pathogen catalog covering selected viruses, bacteria, parasites, and fungi, with dengue as the first detailed research target.

Dengue module includes:
- Clinical/public-health overview and the four DENV serotypes.
- Genome/protein overview (three structural and seven non-structural proteins).
- Interactive 3D protein structure loading from RCSB PDB: 2FOM (DENV-2 NS2B/NS3 protease) and 6KR3 (DENV-2 NS5).
- Research landscape and evidence limitations for antiviral discovery.
- Curated public-health reference links for additional pathogen categories.

Safety and evidence boundary: this is a literature/data-review and molecular-visualization workspace. It does not provide pathogen culture, propagation, virulence enhancement, or transmission optimization workflows. Computational observations are not evidence of antiviral efficacy or clinical benefit. WHO currently states that there is no specific antiviral treatment for dengue; care is supportive and must follow clinical guidance.

References: WHO Dengue Fact Sheet (https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue); RCSB PDB 2FOM (https://www.rcsb.org/structure/2FOM); RCSB PDB 6KR3 (https://www.rcsb.org/structure/6KR3); review of dengue antiviral research (https://pmc.ncbi.nlm.nih.gov/articles/PMC8544673/).
