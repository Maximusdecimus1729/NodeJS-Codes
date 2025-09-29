import * as fs from 'fs';

fs.mkdir('D:\\Nazi', (error) => {
  if (error) throw error;
    console.log('Directory created successfully!');
} );

