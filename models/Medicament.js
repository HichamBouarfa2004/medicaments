import poll from './db.js';


export async function getAllMedicaments() {
      const [rows] = await poll.query('SELECT * FROM medicaments');
      return rows;
}


export async function getMedicament(code) {
      const [rows] = await poll.query('SELECT * FROM medicaments WHERE code = ?', [code]);
      return rows[0];
}

export async function deleteMedicament(code) {
      const [result] = await poll.query('DELETE FROM medicaments WHERE code = ?', [code]);
      return result;
}

export async function addMedicament(medicament) {
      const { code, nomScientifique, nomCommercial, prix, qts } = medicament;
      const [result] = await poll.query(
            'INSERT INTO medicaments (code, nomScientifique, nomCommercial, prix, qts) VALUES (?, ?, ?, ?, ?)',
            [code, nomScientifique, nomCommercial, prix, qts]
      );
      return result;
}

export async function updateMedicament(medicament) {
      const {code, nomScientifique, nomCommercial, prix, qts } = medicament;
      const [result] = await poll.query(
            'UPDATE medicaments SET nomScientifique = ?, nomCommercial = ?, prix = ?, qts = ? WHERE code = ?',
            [nomScientifique, nomCommercial, prix, qts, code]
      );
      return result;
}





