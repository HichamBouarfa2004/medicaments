import mysql2 from 'mysql2/promise';

const pool = mysql2.createPool({
      host: '192.168.16.11',
      port: 3306,
      user: 'hicham',           
      password: '1234',
      database: 'medicaments'
});

export default pool;





