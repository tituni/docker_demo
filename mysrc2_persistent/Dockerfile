FROM node:26 
WORKDIR /mydir  
# Copy in the source code
COPY . .

# Install the application dependencies
RUN npm install
   
# The port which is exposed outside
EXPOSE 3000

# Create a user for the app
RUN useradd app

# Create a folder for the data
RUN mkdir -p /mydir/data
RUN chown -R app:app /mydir/data

# Switch to the app user so the container doesn't run as the root user
USER app

CMD ["node", "./index.js"]