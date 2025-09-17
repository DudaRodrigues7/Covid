/*------- MAPA -------*/
google.charts.load('current', {
  'packages': ['geochart'],
});
google.charts.setOnLoadCallback(desenharMapa);

async function desenharMapa() {
  let data = google.visualization.arrayToDataTable(await mapa());

  let options = {
    colorAxis: { colors: ['#8c298b', '#fea613', '#fdff00', '#fe0902', '#5f035f'] }
  };

  let chart = new google.visualization.GeoChart(document.getElementById('regions_div'));

  chart.draw(data, options);
}

async function mapa() {
  let api = [];

  await fetch('https://covid19-brazil-api.now.sh/api/report/v1/countries')
    .then(Response => Response.json())
    .then(dadosTmp => api = dadosTmp['data'])
    .catch(e => alert(e.mensagem));


  let dados = [['País', 'Casos confirmados']]

  for (let i = 0; i < api.length; i++) {
    dados.push([api[i].country, api[i].confirmed])
  }

  return dados
}

/*------- PIZZA -------*/
google.charts.load("current", { packages: ["corechart"] });
google.charts.setOnLoadCallback(desenharPizza);

async function desenharPizza() {
  let data = google.visualization.arrayToDataTable([
    ['Task', 'Hours per Day'],
    ['Contaminados', 99],
    ['Mortos', 1],
  ]);

  let options = {
    title: 'Porcentagem',
    is3D: true,
    legend: 'bottom'
  };

  let chart = new google.visualization.PieChart(document.getElementById('piechart_3d'));
  chart.draw(data, options);
}


/*------- TABELA -------*/
google.charts.load('current', { 'packages': ['table'] });
google.charts.setOnLoadCallback(desenharTabela);

async function desenharTabela() {
  var data = new google.visualization.DataTable();
  data.addColumn('string', 'Sigla');
  if (window.innerWidth > 768) {
    data.addColumn('string', 'Estado');
    data.addColumn('number', 'Descartados');
  }
  data.addColumn('number', 'Casos');
  data.addColumn('number', 'Mortes');
  data.addColumn('number', 'Suspeitos');

let api = [];

  await fetch('https://covid19-brazil-api.now.sh/api/report/v1')
    .then(Response => Response.json())
    .then(dadosTmp => api = dadosTmp['data'])
    .catch(e => alert(e.mensagem));

  console.table(api)

  
  for (let i = 0; i < api.length; i++) {
    if (window.innerWidth >768 )
            data.addRows([
                [ api[i].uf, api[i].state, api[i].cases, api[i].deaths, api[i].suspects, api[i].refuses]
            ])
        else
        data.addRows([
            [ api[i].uf, api[i].cases, api[i].deaths, api[i].suspects]
   
        ])
  }


  var table = new google.visualization.Table(document.getElementById('table_div'));

  table.draw(data, { showRowNumber: true, width: '100%', height: '100%' });

}