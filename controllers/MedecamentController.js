import {addMedicament, deleteMedicament, getAllMedicaments, getMedicament, updateMedicament} from '../models/Medicament.js';



export async function fetchAllMedicaments(req, res) {
      const medicaments = await getAllMedicaments();
      res.json(medicaments);
}

export async function fetchMedicament(req, res) {
      const { code } = req.params;
      const medicament = await getMedicament(code);
      res.json(medicament);
}


export async function removeMedicament(req, res) {
      const { code } = req.params;  
      const result = await deleteMedicament(code);
      res.json(result);
}

export async function createMedicament(req, res) {
      console.log(req.body);
      const medicament = req.body;
      const result = await addMedicament(medicament);
      res.json(result);
}

export async function modifyMedicament(req, res) {
      const { code } = req.params;
      const medicament = req.body;
      const result = await updateMedicament(code, medicament);
      res.json(result);
}