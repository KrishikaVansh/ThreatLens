function analyzeUrl(raw) {
  let score = 100;
  const hasHttps       = raw.startsWith('https://');
  const hasAt          = raw.includes('@');
  const hasIp          = /https?:\/\/(?:\d{1,3}\.){3}\d{1,3}/.test(raw);
  const longUrl        = raw.length > 75;
  const suspiciousWords = /(login|verify|secure|account|update)/i.test(raw);

  if (!hasHttps)        score -= 25;
  if (hasAt)            score -= 25;
  if (hasIp)            score -= 25;
  if (longUrl)          score -= 10;
  if (suspiciousWords)  score -= 15;

  score = Math.max(0, score);

  let level = 'Safe';
  if (score < 40)      level = 'High Risk';
  else if (score < 70) level = 'Suspicious';

  return { raw, score, level, hasHttps, hasAt, hasIp, suspiciousWords };
}

export default analyzeUrl;