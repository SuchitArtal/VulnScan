import axios from 'axios';

interface FileFinding {
  id: string;
  type: string;
  description: string;
  severity: 'High' | 'Medium' | 'Low';
  remediation: string;
  references: string[];
  timestamp: string;
}

const candidates = [
  'robots.txt',
  '.env',
  '.env.local',
  '.git/config',
  'backup.zip',
  'backup.tar.gz',
  'config.php',
  'config.yaml',
  'wp-config.php',
];

export default async function exposedFilesCheck(baseUrl: string): Promise<FileFinding[]> {
  const results: FileFinding[] = [];
  for (const p of candidates) {
    const url = new URL(p, baseUrl).toString();
    try {
      const res = await axios.get(url, { validateStatus: () => true, maxRedirects: 3, timeout: 5000 });
      if (res.status === 200 && (res.headers['content-length'] ? Number(res.headers['content-length']) > 0 : true)) {
        results.push({
          id: `exposed:${p}`,
          type: 'Exposed File',
          description: `Accessible file: ${url}`,
          severity: p.startsWith('.env') || p.includes('config') ? 'High' : 'Medium',
          remediation: 'Restrict access to sensitive files or remove them from web root.',
          references: ['https://owasp.org/www-project-top-ten/2017/A3_2017-Sensitive_Data_Exposure'],
          timestamp: new Date().toISOString(),
        });
      }
    } catch {
      // ignore network errors per candidate
    }
  }
  return results;
}