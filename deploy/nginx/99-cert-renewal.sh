#!/bin/sh
# Certbot writes a marker after successful renewal. Reload without Docker access.
set -eu
(
  while sleep 60; do
    if [ -f /var/www/certbot/.certificate-renewed ]; then
      if nginx -t -q && nginx -s reload; then
        rm -f /var/www/certbot/.certificate-renewed
        echo "Certificate renewed: Nginx configuration reloaded."
      else
        echo "Certificate renewed: Nginx reload failed; retrying in 60 seconds." >&2
      fi
    fi
  done
) &
