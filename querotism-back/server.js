const express = require('express');
const cors = require('cors');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(cors());
app.use(express.json());

const uri = "mongodb://localhost:27017";
const client = new MongoClient(uri);
const dbName = "querotism";

async function connectDB() {
    try {
        await client.connect();
        console.log("Conectado ao MongoDB nativamente com sucesso!");
    } catch (err) {
        console.error("Erro ao conectar no banco:", err);
    }
}
connectDB();

app.post('/api/tabus', async (req, res) => {
    try {
        const db = client.db(dbName);
        const novoTabu = {
            nome_interdicao: req.body.nome_interdicao,
            categoria: req.body.categoria,
            descricao_sociologica: req.body.descricao_sociologica
        };
        
        const result = await db.collection('tabus').insertOne(novoTabu);
        res.status(201).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/tabus', async (req, res) => {
    try {
        const db = client.db(dbName);
        
        const tabus = await db.collection('tabus').find({}).toArray();
        res.status(200).json(tabus);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.post('/api/transgressoes', async (req, res) => {
    try {
        const db = client.db(dbName);
        const novaTransgressao = {
            nome_manifestacao: req.body.nome_manifestacao,
            descricao: req.body.descricao,
            formato: req.body.formato,
            periodo_historico: req.body.periodo_historico,
            cultura: {
                nome_grupo: req.body.cultura?.nome_grupo,
                regiao_geografica: req.body.cultura?.regiao_geografica,
            },
            referencias: req.body.referencias || [],
            tabus_relacionados: (req.body.tabus_relacionados || []).map(id => new ObjectId(id)),
        };
        const result = await db.collection('transgressoes').insertOne(novaTransgressao);
        res.status(201).json(result);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.get('/api/transgressoes', async (req, res) => {
    try {
        const db = client.db(dbName);
        const transgressoes = await db.collection('transgressoes').aggregate([
            {
                $lookup: {
                    from: 'tabus',
                    localField: 'tabus_relacionados',
                    foreignField: '_id',
                    as: 'tabus_relacionados'
                }
            },
            {
                $addFields: {
                    tabus_relacionados: {
                        $map: {
                            input: '$tabus_relacionados',
                            as: 'tabu',
                            in: {
                                _id: '$$tabu._id',
                                titulo: '$$tabu.nome_interdicao',
                                descricao: '$$tabu.descricao_sociologica',
                                categoria: '$$tabu.categoria'
                            }
                        }
                    }
                }
            }
        ]).toArray();
        res.status(200).json(transgressoes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.delete('/api/transgressoes/:id', async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: 'Formato de ID inválido.' });
    }

    const db = client.db(dbName);
    const result = await db.collection('transgressoes').deleteOne({
      _id: new ObjectId(id)
    });

    if (result.deletedCount === 1) {
      res.status(200).json({ message: 'Transgressão deletada com sucesso.' });
    } else {
      res.status(404).json({ error: 'Transgressão não encontrada.' });
    }
  } catch (error) {
    console.error('Erro ao deletar:', error);
    res.status(500).json({ error: 'Erro interno do servidor.' });
  }
});

app.delete('/api/tabus/:id', async (req, res) => {
    try {
        const { id } = req.params;

        if (!ObjectId.isValid(id)) {
            return res.status(400).json({ error: 'Formato de ID inválido.' });
        }

        const db = client.db(dbName);
        const result = await db.collection('tabus').deleteOne({ _id: new ObjectId(id) });

        if (result.deletedCount === 1) {
            res.status(200).json({ message: 'Tabu deletado com sucesso.' });
        } else {
            res.status(404).json({ error: 'Tabu não encontrado.' });
        }
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});