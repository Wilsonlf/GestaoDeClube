require('dotenv').config();

const sequelize = require('./src/config/database');
const Noticia = require('./src/models/Noticia');
const Ingresso = require('./src/models/Ingresso');
const PagamentoClube = require('./src/models/PagamentoClube');
require('./src/models/IngressoCompra');
require('./src/models/Pagamento');
require('./src/models/CategoriaPagamento');
const { garantirCategoriasPadrao } = require('./src/controllers/categoriaPagamentoController');

const noticias = [
    ['Águia Negra vence clássico e assume a liderança do grupo', 'Em uma noite inspirada no Ninho da Águia, o time venceu por 2 a 1 e chegou à liderança do grupo. Os gols saíram no primeiro tempo e a torcida lotou as arquibancadas do início ao fim.'],
    ['Abertas as vendas de ingressos para a próxima rodada', 'Os ingressos para a próxima partida em casa já estão à venda no site. Sócios torcedores têm desconto conforme o plano: Ninho, Asas Negras ou Voo Supremo. Garanta o seu e apresente o QR Code na portaria.'],
    ['Novo plano Sócio Torcedor: conheça os benefícios', 'O clube apresenta os três planos de sócio torcedor, com mensalidade de 30 dias, descontos em ingressos e benefícios exclusivos. A renovação é feita pelo site, e o sócio recebe um lembrete por e-mail antes do vencimento.'],
    ['Categorias de base estreiam com goleada no estadual', 'Os garotos da base fizeram uma estreia animadora e golearam por 4 a 0. A comissão técnica destacou a entrega do grupo e o trabalho dos últimos meses.'],
    ['Estádio recebe melhorias para a nova temporada', 'Gramado, iluminação e acessos passaram por manutenção. A diretoria investiu para oferecer mais conforto ao torcedor e mais segurança na entrada pela portaria com QR Code.'],
    ['Diretoria anuncia calendário de jogos até o fim do ano', 'O clube divulgou a tabela com as próximas partidas em casa e fora. Fique de olho nas notícias e na página de ingressos para não perder nenhum jogo.'],
    ['Torcida organizada promove ação solidária no estádio', 'Durante a semana, torcedores arrecadaram alimentos e agasalhos na porta do estádio. Toda a arrecadação foi entregue a instituições da cidade.'],
    ['Treino aberto reúne centenas de torcedores', 'A comissão técnica abriu o treino de sábado para o público. Crianças e famílias acompanharam a preparação do time para o próximo desafio.']
];

function diasAFrente(dias, hora, minuto = 0) {
    const d = new Date();
    d.setDate(d.getDate() + dias);
    d.setHours(hora, minuto, 0, 0);
    return d;
}

const partidas = [
    { partida: 'Águia Negra x Atlético Pantanal', competicao: 'Campeonato Estadual', dataPartida: diasAFrente(7, 16), local: 'Ninho da Águia', valor: 30, quantidadeTotal: 500 },
    { partida: 'Águia Negra x União Esportiva', competicao: 'Campeonato Estadual', dataPartida: diasAFrente(14, 19, 30), local: 'Ninho da Águia', valor: 40, quantidadeTotal: 600 },
    { partida: 'Águia Negra x Real Cerrado', competicao: 'Copa Regional', dataPartida: diasAFrente(28, 15), local: 'Ninho da Águia', valor: 50, quantidadeTotal: 800 }
];

const despesas = [
    ['Folha de pagamento - outubro', 'Salários', 145000, '2026-10-05'],
    ['Folha de pagamento - novembro', 'Salários', 148000, '2026-11-05'],
    ['Manutenção do gramado', 'Manutenção', 8500, '2026-10-12'],
    ['Reparo da iluminação', 'Manutenção', 6200, '2026-11-09'],
    ['Taxa de arbitragem - rodada', 'Arbitragem', 3400, '2026-10-20'],
    ['Taxa de arbitragem - rodada', 'Arbitragem', 3400, '2026-11-14'],
    ['Ônibus para jogo fora de casa', 'Transporte', 5800, '2026-10-25'],
    ['Fretamento - viagem ao interior', 'Transporte', 7200, '2026-11-12'],
    ['Uniformes e bolas de treino', 'Material esportivo', 12300, '2026-10-03'],
    ['Reposição de material de treino', 'Material esportivo', 4300, '2026-11-02']
];

async function seedDemo() {
    await sequelize.authenticate();
    await sequelize.sync();
    await garantirCategoriasPadrao();

    let n = 0;
    for (const [titulo, conteudo] of noticias) {
        const [, criada] = await Noticia.findOrCreate({ where: { titulo }, defaults: { conteudo } });
        if (criada) n++;
    }
    console.log(`Notícias novas: ${n}`);

    n = 0;
    for (const p of partidas) {
        const [, criada] = await Ingresso.findOrCreate({
            where: { partida: p.partida, competicao: p.competicao },
            defaults: { ...p, status: 'ativo' }
        });
        if (criada) n++;
    }
    console.log(`Partidas com ingresso novas: ${n}`);

    n = 0;
    for (const [descricao, categoria, valor, dataPagamento] of despesas) {
        const [, criada] = await PagamentoClube.findOrCreate({
            where: { descricao, categoria, dataPagamento },
            defaults: { valor }
        });
        if (criada) n++;
    }
    console.log(`Despesas novas: ${n}`);

    console.log('Seed de demonstração concluído!');
    await sequelize.close();
}

seedDemo().catch(async (erro) => {
    console.error('Erro ao popular o banco:', erro);
    process.exitCode = 1;
    await sequelize.close().catch(() => {});
});
