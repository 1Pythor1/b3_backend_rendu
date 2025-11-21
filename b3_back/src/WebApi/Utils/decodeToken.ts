import fs from 'fs';
import { importPKCS8, compactDecrypt } from 'jose';


export async function decodeToken(token: string): Promise<string> {
    const privateKeyPEM = fs.readFileSync('./key/private.key', 'utf8');
    const privateKey = await importPKCS8(privateKeyPEM, 'RSA-OAEP-256');

    const { plaintext } = await compactDecrypt(token, privateKey);
    const payload = new TextDecoder().decode(plaintext);
    
    return payload;
}
