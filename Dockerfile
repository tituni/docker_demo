FROM node:26 
WORKDIR /mydir  
# Copy in the source code
COPY mysrc .

# Install the application dependencies
RUN npm install
   
# The port which is exposed outside
EXPOSE 3000

# Setup an app user so the container doesn't run as the root user
RUN useradd app
USER app

CMD ["node", "./index.js"]