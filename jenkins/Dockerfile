# Jenkins local para el Reto 4 con Node.js y dependencias de navegadores
FROM node:26-slim AS node

FROM jenkins/jenkins:lts-jdk21
USER root
COPY --from=node /usr/local/bin/node /usr/local/bin/node
COPY --from=node /usr/local/lib/node_modules /usr/local/lib/node_modules
RUN ln -s /usr/local/lib/node_modules/npm/bin/npm-cli.js /usr/local/bin/npm \
 && ln -s /usr/local/lib/node_modules/npm/bin/npx-cli.js /usr/local/bin/npx \
 && apt-get update \
 && apt-get install -y --no-install-recommends libatomic1 \
 # Dependencias de sistema de Chromium (Playwright)
 && npx -y playwright@1.66.0 install-deps chromium \
 # Dependencias de sistema de Cypress (Electron + Xvfb)
 && apt-get install -y --no-install-recommends xvfb xauth libnotify-dev libgbm-dev libnss3 libxss1 libxtst6 \
 && (apt-get install -y --no-install-recommends libgtk-3-0t64 || apt-get install -y --no-install-recommends libgtk-3-0) \
 && (apt-get install -y --no-install-recommends libasound2t64 || apt-get install -y --no-install-recommends libasound2) \
 && rm -rf /var/lib/apt/lists/* \
 && git config --system --add safe.directory '*'
USER jenkins
COPY plugins.txt /usr/share/jenkins/ref/plugins.txt
RUN jenkins-plugin-cli -f /usr/share/jenkins/ref/plugins.txt
COPY casc.yaml /var/jenkins_home/casc.yaml
