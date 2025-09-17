
google.charts.load('current', {
    'packages': ['geochart'],
});
google.charts.setOnLoadCallback(desenharMapa);

async function desenharMapa() {
    let data = google.visualization.arrayToDataTable(await obterDadosMapa());

    let options = {//region: '002'
        colorAxis: {colors: ['#a9f04d', '#3ddb8f', '#2cb8b2', '#268fbe', '#551bb3']}
    };

    let chart = new google.visualization.GeoChart(document.getElementById('regions_div'));

    chart.draw(data, options);
}


async function obterDadosMapa() {
    let apiDados = [];

    await fetch('https://covid19-brazil-api.now.sh/api/report/v1/countries')
        .then(response => response.json())
        .then(dadosTmp => apiDados = dadosTmp['data'])
        .catch(e => alert(e.message));

    let dados = [
        ['País', 'Casos confrimados']
    ]

    for (let i = 0; i < apiDados.length; i++) {
    dados.push([apiDados[i].country, apiDados[i].confirmed])
    }

    return dados
}


//gráfico de pizza
google.charts.load('current', { 'packages': ['corechart'] });
google.charts.setOnLoadCallback(desenharPizza);

async function desenharPizza() {

    let data = google.visualization.arrayToDataTable( await obterDadosPizza() );

    let options = {
        title: '',
        //pieHole: 0.4,
        is3D: true,
        legend: 'bottom'
    };

    let chart = new google.visualization.PieChart(document.getElementById('piechart'));

    chart.draw(data, options);
}

//Função para gráfico pizza

async function obterDadosPizza() {
    let apiDados = [];

    await fetch('https://covid19-brazil-api.now.sh/api/report/v1/countries')
        .then(response => response.json())
        .then(dadosTmp => apiDados = dadosTmp['data'])
        .catch(e => alert(e.message));

    let casos = 0
    let casosConfirmados = 0 
    let mortes = 0
    let recuperado = 0 

    for (let i = 0; i < apiDados.length; i++){
        casos += apiDados[i].cases 

        casosConfirmados += apiDados[i].confirmed

        mortes += apiDados[i].deaths

        recuperado += apiDados[i].recovered
    }

    let estrutura = [
        ['Categoria', 'Total'],
        ['casos',    casos],
        ['Confirmados', casosConfirmados],
        ['Mortes',  mortes],
        ['Recuperados', recuperado]
      ];

      console.table(estrutura);
      return estrutura;
}




// tabela
google.charts.load('current', { 'packages': ['table'] });
google.charts.setOnLoadCallback(drawTable);

async function drawTable() {
    var data = new google.visualization.DataTable();
    data.addColumn('string', 'Name');
    data.addColumn('number', 'Salary');
    data.addColumn('boolean', 'Full Time Employee');
    data.addRows([
        ['Mike', { v: 10000, f: '$10,000' }, true],
        ['Jim', { v: 8000, f: '$8,000' }, false],
        ['Alice', { v: 12500, f: '$12,500' }, true],
        ['Bob', { v: 7000, f: '$7,000' }, true],
        ['Mike', { v: 10000, f: '$10,000' }, true],
        ['Jim', { v: 8000, f: '$8,000' }, false],
        ['Alice', { v: 12500, f: '$12,500' }, true],
        ['Bob', { v: 7000, f: '$7,000' }, true], ['Mike', { v: 10000, f: '$10,000' }, true],
        ['Jim', { v: 8000, f: '$8,000' }, false],
        ['Alice', { v: 12500, f: '$12,500' }, true],
        ['Bob', { v: 7000, f: '$7,000' }, true]
    ]);

    var table = new google.visualization.Table(document.getElementById('table_div'));

    table.draw(data, { showRowNumber: true, width: '100%', height: '100%' });
}

//função tabela

async function obterDadosTabela(){
    let apiDados = [];

    await fetch('https://covid19-brazil-api.vercel.app/api/report/v1')
        .then(response => response.json())
        .then(dadosTmp => apiDados = dadosTmp['data'])
        .catch(e => alert(e.message));
}



google.charts.load('current', {
    'packages': ['geochart'],
});
google.charts.setOnLoadCallback(desenharMapa);

async function desenharMapa() {
    let data = google.visualization.arrayToDataTable(await obterDadosMapa());

    let options = {//region: '002'
        colorAxis: {colors: ['#a9f04d', '#3ddb8f', '#2cb8b2', '#268fbe', '#551bb3']}
    };

    let chart = new google.visualization.GeoChart(document.getElementById('regions_div'));

    chart.draw(data, options);
}


async function obterDadosMapa() {
    let apiDados = [];

    await fetch('https://covid19-brazil-api.now.sh/api/report/v1/countries')
        .then(response => response.json())
        .then(dadosTmp => apiDados = dadosTmp['data'])
        .catch(e => alert(e.message));

    let dados = [
        ['País', 'Casos confrimados']
    ]

    for (let i = 0; i < apiDados.length; i++) {
    dados.push([apiDados[i].country, apiDados[i].confirmed])
    }

    return dados
}


//gráfico de pizza
google.charts.load('current', { 'packages': ['corechart'] });
google.charts.setOnLoadCallback(desenharPizza);

async function desenharPizza() {

    let data = google.visualization.arrayToDataTable( await obterDadosPizza() );

    let options = {
        title: '',
        //pieHole: 0.4,
        is3D: true,
        legend: 'bottom'
    };

    let chart = new google.visualization.PieChart(document.getElementById('piechart'));

    chart.draw(data, options);
}

//Função para gráfico pizza

async function obterDadosPizza() {
    let apiDados = [];

    await fetch('https://covid19-brazil-api.now.sh/api/report/v1/countries')
        .then(response => response.json())
        .then(dadosTmp => apiDados = dadosTmp['data'])
        .catch(e => alert(e.message));

    let casos = 0
    let casosConfirmados = 0
    let mortes = 0
    let recuperado = 0

    for (let i = 0; i < apiDados.length; i++){
        casos += apiDados[i].cases

        casosConfirmados += apiDados[i].confirmed

        mortes += apiDados[i].deaths

        recuperado += apiDados[i].recovered
    }

    let estrutura = [
        ['Categoria', 'Total'],
        ['casos',    casos],
        ['Confirmados', casosConfirmados],
        ['Mortes',  mortes],
        ['Recuperados', recuperado]
      ];

      console.table(estrutura);
      return estrutura;
}




// tabela
google.charts.load('current', { 'packages': ['table'] });
google.charts.setOnLoadCallback(drawTable);

async function drawTable() {
    var data = new google.visualization.DataTable();
    data.addColumn('string', 'Sigla');
    if (window.innerWidth >768 ){
        data.addColumn('string', 'Estado');
        data.addColumn('number', 'Descartados');
    }
    data.addColumn('number', 'Casos');
    data.addColumn('number', 'Mortes');
    data.addColumn('number', 'Suspeitos');
    

    let apiDados = [];

    await fetch('https://covid19-brazil-api.vercel.app/api/report/v1')
        .then(response => response.json())
        .then(dadosTmp => apiDados = dadosTmp['data'])
        .catch(e => alert(e.message));
   

    for(let i = 0; i < apiDados.length; i++){

        if (window.innerWidth >768 )
            data.addRows([
                [ apiDados[i].uf, apiDados[i].state, apiDados[i].cases, apiDados[i].deaths, apiDados[i].suspects, apiDados[i].refuses]
            ])
        else 
        data.addRows([
            [ apiDados[i].uf, apiDados[i].cases, apiDados[i].deaths, apiDados[i].suspects]
    
        ])

    }

    var table = new google.visualization.Table(document.getElementById('table_div'));
     
    table.draw(data, { showRowNumber: true, width: '100%', height: '100%' });
}