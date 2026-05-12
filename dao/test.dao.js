const { finished } = require('combined-stream');
const db = require('../services/firebase.service'); // equivalente a mysql.service

const COLLECTION = 'test';

const getAll = async (req, res) => {
  try {
    const snapshot = await db.collection(COLLECTION).get();
    const rows = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getById = async (req, res) => {
  try {
    const docSnap = await db.collection(COLLECTION).doc(req.params.id).get();

    if (!docSnap.exists) return res.status(404).json({ error: 'Not Found' });
    res.json({ id: docSnap.id, ...docSnap.data() });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const create = async (req, res) => {
  try {
    const { name, birthdate } = req.body;
    if (!name || !birthdate) {
      return res.status(400).json({ error: 'Bad Request' });
    }

    const docRef = await db.collection(COLLECTION).add({ name, birthdate });
    res.status(201).json({ id: docRef.id, name, birthdate });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const set = async (req, res) => {
  try {
    const { name, birthdate } = req.body;
    if (!name || !birthdate) {
      return res.status(400).json({ error: 'Bad Request' });
    }

    const docRef = db.collection(COLLECTION).doc(req.params.id);
    await docRef.set({ name, birthdate });
    res.json({ id: req.params.id, name, birthdate });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const subsection = async (req, res) => {
  try {
    const parentId = req.params.id; 

    const data = {
      name: "Sergio",
      ocupations: ["Teacher", "Engineer", "Developer"],  
      degrees: [                                          
        {
          name: "Multimedia Engineering",
          date: 2022,
          finished: true,
          university: "Universidad San Buenaventura"
        },
        {
          name: "Specialty in Pedagogy and University Teaching",
          date: 2025,
          finished: true,
          university: "Universidad San Buenaventura"
        },
        {
          name: "Magister in Systems Engineering and Computer Science",
          date: 2028,
          finished: false,
          university: "Universidad Nacional de Colombia"
        }
      ]
    };
 
    const docRef = await db
      .collection("test")   
      .doc(parentId)        
      .collection("teacher") 
      .add(data);           
 
    res.status(201).json({ id: docRef.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


module.exports = { getAll, getById, create, set, subsection };
