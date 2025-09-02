// Usage: node scripts/ingest_programs_from_csv.js ./scripts/sample_programs.csv
import fs from 'fs';
import { parse } from 'csv-parse';

const file = process.argv[2];
if (!file) {
  console.error('Usage: node scripts/ingest_programs_from_csv.js <csvfile>');
  process.exit(1);
}

const rows = [];
fs.createReadStream(file)
  .pipe(parse({ columns: true, trim: true }))
  .on('data', (rec) => rows.push(rec))
  .on('end', () => {
    // For MVP, just output SQL INSERTs for the programs table
    const sql = rows.map(r => `INSERT INTO programs (id, university_id, name, level, language, tuition_estimate, application_deadline, apply_url, conditional_flag, conditional_details, min_language_requirements, min_gpa, evidence_url, confidence_score, last_checked_at)
VALUES ('${r.id}', '${r.university_id}', '${r.name}', '${r.level}', '${r.language}', '${r.tuition_estimate}', '${r.application_deadline}', '${r.apply_url}', ${r.conditional_flag || 'false'}, ${r.conditional_details ? `'${r.conditional_details.replace(/'/g, "''")}'` : 'NULL'}, ${r.min_language_requirements ? `'${r.min_language_requirements.replace(/'/g, "''")}'` : 'NULL'}, ${r.min_gpa ? `'${r.min_gpa}'` : 'NULL'}, ${r.evidence_url ? `'${r.evidence_url}'` : 'NULL'}, ${r.confidence_score || 0.7}, NOW());`).join('\n');
    console.log(sql);
  });