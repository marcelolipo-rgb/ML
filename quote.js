const FMP_KEY = '0Zl3LFHDtcsJfx7pB6YJI98LdyEtZy99';

exports.handler = async (event) => {
  const type = event.queryStringParameters?.type || 'quotes';
  const symbols = event.queryStringParameters?.symbols || '';

  let url;
  if (type === 'quotes') {
    url = `https://financialmodelingprep.com/api/v3/quote/${symbols}?apikey=${FMP_KEY}`;
  } else if (type === 'metrics') {
    url = `https://financialmodelingprep.com/api/v3/key-metrics-ttm/${symbols}?apikey=${FMP_KEY}`;
  } else if (type === 'targets') {
    url = `https://financialmodelingprep.com/api/v4/price-target-consensus?symbol=${symbols}&apikey=${FMP_KEY}`;
  }

  try {
    const res  = await fetch(url);
    const data = await res.json();
    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json', 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify(data),
    };
  } catch (e) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: e.message }),
    };
  }
};
