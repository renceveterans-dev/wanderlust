
<?php

    Class Connection {

        protected $con;

        // private $server = "mysql:host=laurencedb.c5s8iow4k0wi.ap-southeast-2.rds.amazonaws.com;dbname=wlph";
        // private $user = "admin";
        // private $pass = "Anncamille09$";


        private $server = "mysql:host=localhost;dbname=wlph";
        private $user = "root";
        private $pass = "T-GQEd]9rlUog_Bu";
     
        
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