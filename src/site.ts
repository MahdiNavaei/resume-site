export const profile = {
  name: 'Mahdi Navaei',
  role: 'Senior AI/ML Engineer',
  email: 'mahdinavaei1367@gmail.com',
  github: 'https://github.com/MahdiNavaei',
  linkedin: 'https://www.linkedin.com/in/mahdinavaei/',
  orcid: 'https://orcid.org/0009-0004-1087-0234',
};

export function local(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + '/' + path.replace(/^\//, '');
}

export const links = {
  recommender: profile.github + '/hybrid-retail-recommender',
  hai: profile.github + '/HAI-FirstDay-Risk-Prediction',
};

export const papers = [
  {
    title: 'Leveraging Machine Learning for Pediatric Appendicitis Diagnosis',
    authors: 'Mahdi Navaei, Zohre Doogchi, Fatemeh Gholami, and Moein Kermanizadeh Tavakoli',
    venue: 'Health Science Reports',
    year: '2025',
    doi: '10.1002/hsr2.70756',
    note: 'Retrospective study combining clinical, laboratory, and imaging data. My contributions included methodology, software, analysis, and validation.',
  },
  {
    title: 'Machine Learning Models for Predicting Heart Failure',
    authors: 'Mahdi Navaei and Zohre Doogchi',
    venue: 'Insights of Cardiovascular Pharmacology Research',
    year: '2024',
    doi: '10.33140/ICVPR.04.01.02',
  },
  {
    title: 'Forecasting Next-Time-Step Forex Market Stock Prices Using Neural Networks',
    authors: 'Mahdi Navaei and Mostafa Pahlevanzadeh',
    venue: 'Advances in Machine Learning & Artificial Intelligence',
    year: '2024',
    doi: '10.33140/AMLAI.05.02.09',
  },
];

export const titleThesis = 'Forecasting PM2.5 Concentrations in Tehran Using an Attention-Based LSTM with an Explainable AI Framework and Uncertainty Quantification';
