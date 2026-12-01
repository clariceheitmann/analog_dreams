const codigo = document.getElementById('codigo')
const nome = document.getElementById('nome')
const btnBuscarCodigo = document.getElementById('btnBuscarCodigo')
const btnBuscarNome = document.getElementById('btnBuscarNome')
const btnListar = document.getElementById('btnListar')
const tabelaUsuarios = document.getElementById('tabelaUsuarios')
const mensagem = document.getElementById('mensagem')

const baseUrl = 'http://localhost:3000'

const token = localStorage.getItem('token')

function mostrarMensagem(texto) {
    mensagem.textContent = texto
}

async function requisicao(url) {
    if (!token) {
        mostrarMensagem('Faça login antes de acessar esta página.')
        return null
    }

    try {
        const resposta = await fetch(url, {
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        const dados = await resposta.json()

        if (!resposta.ok) {
            mostrarMensagem(
                dados.message || 'Não foi possível realizar a consulta.'
            )
            return null
        }

        mostrarMensagem('')
        return dados

    } catch (erro) {
        console.error('Erro na requisição:', erro)
        mostrarMensagem('Não foi possível conectar ao servidor.')
        return null
    }
}

function mostrarUsuarios(usuarios) {
    tabelaUsuarios.replaceChildren()

    const lista = Array.isArray(usuarios) ? usuarios : [usuarios]

    if (lista.length === 0 || !lista[0]) {
        tabelaUsuarios.innerHTML =
            '<tr><td colspan="6">Nenhum usuário encontrado.</td></tr>'
        return
    }

    lista.forEach(usuario => {
        const linha = document.createElement('tr')

        const valores = [
            usuario.id,
            usuario.nome,
            usuario.sobreNome,
            usuario.email,
            usuario.telefone,
            usuario.tipo || 'usuario'
        ]


        const celulaAcoes = document.createElement('td')

        const btnExcluir = document.createElement('button')
        btnExcluir.textContent = 'Excluir'

        btnExcluir.addEventListener('click', () => {
            excluirUsuario(usuario.id, usuario.nome)
        })

        celulaAcoes.appendChild(btnExcluir)
        linha.appendChild(celulaAcoes)


        valores.forEach(valor => {
            const celula = document.createElement('td')
            celula.textContent = valor ?? ''
            linha.appendChild(celula)
        })

        tabelaUsuarios.appendChild(linha)
    })
}

btnListar.addEventListener('click', async () => {
    const dados = await requisicao(`${baseUrl}/usuarios`)

    if (dados !== null) {
        mostrarUsuarios(dados)
    }
})

btnBuscarCodigo.addEventListener('click', async () => {
    if (!codigo.value || Number(codigo.value) < 1) {
        mostrarMensagem('Digite um código válido.')
        return
    }

    const dados = await requisicao(
        `${baseUrl}/usuario/${encodeURIComponent(codigo.value)}`
    )

    if (dados !== null) {
        mostrarUsuarios(dados)
    }
})

btnBuscarNome.addEventListener('click', async () => {
    if (!nome.value.trim()) {
        mostrarMensagem('Digite o nome do usuário.')
        return
    }

    const dados = await requisicao(
        `${baseUrl}/usuario/buscar/${encodeURIComponent(nome.value.trim())}`
    )

    if (dados !== null) {
        mostrarUsuarios(dados)
    }
})


async function excluirUsuario(id, nome) {
    const confirmar = confirm(
        `Tem certeza que deseja excluir o usuário ${nome} (código ${id})?`
    )

    if (!confirmar) {
        return
    }

    if (!token) {
        mostrarMensagem('Faça login antes de continuar.')
        return
    }

    try {
        const resposta = await fetch(`${baseUrl}/usuario/${id}`, {
            method: 'DELETE',
            headers: {
                Authorization: `Bearer ${token}`
            }
        })

        const texto = await resposta.text()
        let dados = {}

        try {
            dados = texto ? JSON.parse(texto) : {}
        } catch (erro) {
            mostrarMensagem('O servidor retornou uma resposta inválida.')
            return
        }

        if (!resposta.ok) {
            mostrarMensagem(
                dados.message || `Erro HTTP ${resposta.status}`
            )
            return
        }

        mostrarMensagem('Usuário excluído com sucesso!')

        btnListar.click()

    } catch (erro) {
        console.error('Erro ao excluir usuário:', erro)
        mostrarMensagem('Não foi possível conectar ao servidor.')
    }
}

