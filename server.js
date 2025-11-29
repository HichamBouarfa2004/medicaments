import express from 'express';
import { fetchAllMedicaments, fetchMedicament, removeMedicament, createMedicament, modifyMedicament } from './controllers/MedecamentController.js';
const app = express();
const port = 5000;                                                                  


 // Add CORS middleware
    app.use((req, res, next) => {
      res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000'); // Allow requests from your frontend origin
      next();
});

// Add JSON parsing middleware
app.use(express.json());

app.get('/medicaments', fetchAllMedicaments);
app.get('/medicaments/:code', fetchMedicament);
app.delete('/medicaments/:code', removeMedicament);
app.post('/medicaments', createMedicament);
app.put('/medicaments/:code', modifyMedicament);

app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}/`);
});