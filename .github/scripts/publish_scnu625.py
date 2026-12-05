"""Publish the explicit new-directory allowlist. No existing page is touched."""
import hashlib
import mimetypes
import os
from pathlib import Path
from qcloud_cos import CosConfig, CosS3Client

FILES = ('questions.js', 'core.js', 'app.js', 'styles.css', 'icon.svg', 'index.html')
ROOT = Path(__file__).resolve().parents[2] / 'scnu625'

def main():
    for name in FILES:
        path = ROOT / name
        if not path.is_file() or path.is_symlink():
            raise ValueError('Missing or unsafe public asset: ' + name)
    client = CosS3Client(CosConfig(
        Region=os.environ['COS_REGION'].strip(),
        SecretId=os.environ['TENCENTCLOUD_SECRET_ID'].strip(),
        SecretKey=os.environ['TENCENTCLOUD_SECRET_KEY'].strip(), Scheme='https'))
    bucket = os.environ['COS_BUCKET'].strip()
    for name in FILES:
        body = (ROOT / name).read_bytes()
        content_type = {'js':'application/javascript','svg':'image/svg+xml'}.get(name.rsplit('.',1)[1]) or mimetypes.guess_type(name)[0] or 'application/octet-stream'
        client.put_object(Bucket=bucket, Key='scnu625/' + name, Body=body,
                          ContentType=content_type+'; charset=utf-8', CacheControl='no-cache')
        downloaded = client.get_object(Bucket=bucket, Key='scnu625/' + name)['Body'].get_raw_stream().read()
        if hashlib.sha256(downloaded).digest() != hashlib.sha256(body).digest():
            raise RuntimeError('Verification failed: ' + name)
        print('Published and verified scnu625/' + name)

if __name__ == '__main__':
    main()
