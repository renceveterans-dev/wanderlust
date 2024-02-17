
<?php

    Class Connection {

        protected $con;

        private $server = "mysql:host=renceveteransdev19047.ipagemysql.com;dbname=wlph";
        private $user = "wlph_2";
        private $pass = "Anncamille09$";


/*        private $server = "mysql:host=localhost;dbname=ojtrms_db";
        private $user = "root";
        private $pass = "";*/
     
        
        private $options  = array(
          PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
          PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC
        );
        
        
 
      	public function openConnection(){

             try{
    
                $this->con = new PDO($this->server, $this->user,$this->pass,$this->options);
            
                return $this->con;
    
            } catch (PDOException $e){

                echo "There is some problem in connection: " . $e->getMessage();

            }

       	}
    
        public function closeConnection() {
        
           	$this->con = null;
        
        }
        
    }

?>