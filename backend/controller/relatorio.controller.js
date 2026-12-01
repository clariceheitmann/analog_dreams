const Pedido = require('../models/Pedido')
const ItemPedido = require('../models/ItemPedido')
const Produto = require('../models/Produto')
const Estoque = require('../models/Estoque')

const vendas = async (req, res) => {

    try {

        const pedidos = await Pedido.findAll({

            where: {
                status: 'PAGO'
            },

            include: [
                {
                    model: ItemPedido,
                    as: 'itens',
                    include: [
                        {
                            model: Produto,
                            as: 'produto'
                        }
                    ]
                }
            ],

            order: [['data_pedido', 'ASC']]

        })

        const resultado = pedidos.map(pedido => ({

            id: pedido.id,

            data: pedido.data_pedido,

            valor_total: Number(pedido.valor_total),

            itens: pedido.itens.map(item => ({

                produto: item.produto
                    ? item.produto.album
                    : 'Produto não encontrado',

                quantidade: item.quantidade,

                subtotal: Number(item.subtotal)

            }))

        }))

        res.status(200).json(resultado)

    } catch (err) {

        console.error('Erro ao gerar relatório de vendas!', err)

        res.status(500).json({
            message: 'Erro ao gerar relatório de vendas!'
        })

    }

}


const estoque = async (req, res) => {

    try {

        const produtos = await Produto.findAll({

            include: [
                {
                    model: Estoque,
                    as: 'estoque'
                }
            ],

            order: [['nome', 'ASC']]

        })

        const resultado = produtos.map(produto => ({

            id: produto.id,

            nome: produto.album,

            artista: produto.artista,

            formato: produto.formato,

            quantidade: produto.estoque
                ? produto.estoque.quantidade
                : 0

        }))

        res.status(200).json(resultado)

    } catch (err) {

        console.error('Erro ao gerar relatório de estoque!', err)

        res.status(500).json({
            message: 'Erro ao gerar relatório de estoque!'
        })

    }

}


module.exports = {
    vendas,
    estoque
}
