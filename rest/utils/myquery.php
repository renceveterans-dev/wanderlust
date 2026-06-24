<?php

	Class MyQuery {

		const INSERT = "insert";
		const INSERT_GETID = "insert_getlastid";
		const UPDATE = "update";
		const UPDATE_V2 = "update2";
		const SELECT = "select";
		const SELECT_ALL = "selectall";

		private $obj = null;

		private $messageArray = null;

		private $logs = null;

		private $database = null;

		public function prepare(){

			$this->$messageArray = array();
		    $this->$logs = array();
		    
		    $this->$database = new Connection();
		    $this->$obj = $this->$database->openConnection();
		}

		    //QUERY//
	    
	    public function executeQuery($tablename, $data, $type, $where = null, $others = ""){

	        $result = null;
	        
	        switch ($type){
	            
	            
	            case "insert":
	                
	                $fieldnames =  $this->setFieldnames($data);
	                
	                $values =  $this->setValues($data);
	                
	                $sql = "INSERT INTO ";
	                $sql .= $tablename;
	                $sql .= " (".$fieldnames .") ";
	                $sql .= "VALUES";
	                $sql .= " (".$values.") ";
	                
	                try{
	                
	                    $statement =  $this->$obj -> prepare($sql);
	                    
	                    $result = $statement -> execute();
	                    
	                    if(!$result){
	                         echo $sql;
	                    }
	                
	                }catch(Exception $e){
	                    echo $sql."\n".$e;
	                   
	                }
	          
	                
	                
	                break;
	                
	            case "insert_getlastid":
	                
	                $fieldnames =  $this->setFieldnames($data);
	                
	                $values =  $this->setValues($data);
	                
	                $sql = "INSERT INTO ";
	                $sql .= $tablename;
	                $sql .= " (".$fieldnames .") ";
	                $sql .= "VALUES";
	                $sql .= " (".$values.") ";
	                
	                try{
	                
	                    $statement =  $this->$obj -> prepare($sql);
	                
	                    $result1 = $statement -> execute();
	                    
	                    $result =  $this->$obj -> lastInsertId();
	                    
	                    if(!$result){
	                         echo $sql;
	                    }
	                
	                }catch(Exception $e){
	                    echo $sql."\n".$e;
	                   
	                }
	                
	                
	                break;
	                
	            case "update":
	                
	                $where_clause =  $this->setWhereClause($where);
	                $set_clasue =  $this->setAssignment($data);
	                
	                $sql = "UPDATE ";
	                $sql .= $tablename;
	                $sql .= " SET ".$set_clasue. " ". $where_clause;
	                
	                try{
	                
	                    $statement =  $this->$obj -> prepare($sql);
	                
	                    $result = $statement -> execute();
	                    
	                    if(!$result){
	                         echo $sql;
	                    }
	                
	                
	                }catch(Exception $e){
	                    echo $sql."\n".$e;
	                   
	                }
	                
	                
	        
	                break;

	            case "update2":

	                
	                $where_clause =  $this->set_Binded_WhereClause($where);
	                $set_clasue =  $this->setBindedAssignment($data);
	                
	                $set_bindings =  $this->prepareBindings($data);
	                $where_bindings =  $this->prepareBindings($where);
	                
	                $sql = "UPDATE ";
	                $sql .= $tablename;
	                $sql .= " SET ".$set_clasue. " ". $where_clause;

	                $data_bindings = array_merge($set_bindings,$where_bindings);

	                if($statement = $this->$obj -> prepare($sql)){

	                    // foreach ($set_bindings as $key => $val) {

	                    //     $statement->bindParam($key,  $val,  PDO::PARAM_STR);

	                    //     echo "$statement->bindParam(".$key.",  ".$val.",  PDO::PARAM_STR)"."\n";
	                    // }

	                    // foreach ($where_bindings as $key => $val) {

	                    //     $statement->bindParam($key,  $val, PDO::PARAM_INT);
	                    //     echo "$statement->bindParam(".$key.",  ".$val.",  PDO::PARAM_INT)"."\n";
	                    // }

	                
	                    $result = $statement -> execute($data_bindings);

	                    if(!$statement -> execute($data_bindings)){
	                         echo $sql;
	                    }
	                
	                
	                
	                    if(!$result){
	                        echo "QUERY : ".$sql."\n";
	                        echo "BINDING : ".json_encode($set_bindings)."\n";
	                    }
	                     
	           
	                }else{
	                     echo "PREPARE FAIL : ".$sql."\n";
	                }
	            
	                
	                break;
	                
	            case "selectall":
	                
	                $fieldnames =  $this->getFieldnames($data);
	                
	                if($where != null){
	                    $where_clause =  $this->set_Binded_WhereClause($where);
	                    
	                }else{
	                    $where_clause = "";
	                }
	                
	                if($others == null){
	                    $others = "";
	                }
	                
	                

	                $sql = "SELECT ";
	                $sql .= $fieldnames;
	                $sql .= " FROM ".$tablename." ";
	                $sql .= $where_clause;
	                $sql .= $others;
	        
	                $parameters = array();
	               

	                try{
	                
	                    $statement = $this->$obj->prepare($sql);
	                
	                    if($where != null){
	                        foreach ($where as $key => $val) {
	                            $parameters[':'.$key] = $val;
	                        }
	                        
	                        $statement->execute($parameters);
	                    }else{
	                       $statement->execute();
	                    }
	                    
	                   
	                    $result = $statement ->fetchAll();  
	                    
	                    if(!$result){
	                        //echo $sql;
	                    }
	                
	                
	                }catch(Exception $e){
	                    echo $sql."\n".$e;
	                   
	                }
	                
	               
	                break;
	                
	             case "select":
	                
	                $fieldnames =  $this->getFieldnames($data);
	                if($where != null){
	                    $where_clause =  $this->set_Binded_WhereClause($where);
	                }else{
	                    $where_clause = "";
	                }
	                
	                if($others == null){
	                    $others = "";
	                }
	                
	                

	                $sql = "SELECT ";
	                $sql .= $fieldnames;
	                $sql .= " FROM ".$tablename." ";
	                $sql .= $where_clause;
	                $sql .= $others;
	        
	                $parameters = array();
	                
	                 try{
	                
	                    
	                    $statement =  $this->$obj->prepare($sql);
	                    
	                    if($where != null){
	                        foreach ($where as $key => $val) {
	                            $parameters[':'.$key] = $val;
	                        }
	                        
	                        $statement->execute($parameters);
	                        
	                    }else{
	                        
	                        $statement->execute();
	                       
	                    }
	                    
	                    $result = $statement ->fetch();  
	                    
	                    if(!$result){
	                        //echo $sql;
	                    }
	                
	                
	                }catch(Exception $e){
	                    echo $sql."\n".$e;
	                   
	                }

	                break;
	        }
	    
	         
	       	$this->$database = null;
	        
	        return $result; 
	         
	    }
	    
	    public  function getFieldnames($data){
	        $lastvalue = array_pop($data);
	        
	        $values = "";
	                
	        foreach($data as $key){
	           
	            $values .= " ".$key." ,  ";
	        }
	        
	        return $values . "  ".$lastvalue." ";
	    }
	    
	    public function setValues($data){
	        $lastvalue = array_pop($data);
	        $values = "";
	                
	        foreach($data as $key){
	            
	            $values .= " '".$key."',  ";
	        }
	        
	        return $values . " '".$lastvalue."' ";
	    }
	    
	    public function setFieldnames($data){
	        
	        $fieldnames = array_keys($data);
	        $lastfield = array_pop($fieldnames);
	        $fields = "";
	        
	        foreach($fieldnames as $key){
	          
	            $fields .= $key.",  ";
	        }
	        
	        return $fields ." ". $lastfield;
	    }
	    
	    public function setAssignment($data){
	        
	        $clause = "";
	        $fieldnames = array_keys($data);
	        $lastfield = array_pop($fieldnames);
	        $values = array_values($data);
	        $lastvalue = array_pop($data);
	                
	        for($i = 0; $i < count($fieldnames) ; $i++){
	            $clause .= $fieldnames[$i]."  = '".$values[$i]."' ,  ";
	        }
	        
	        $clause .=  $lastfield." = '".$lastvalue."' ";
	        
	        return $clause;
	        
	    }
	    
	    public function setWhereClause($data){
	        $clause = "";
	        $fieldnames = array_keys($data);
	        $lastfield = array_pop($fieldnames);
	        $values = array_values($data);
	        $lastvalue = array_pop($data);
	        
	        $clause .= " WHERE ";
	                
	        for($i = 0; $i < count($fieldnames) ; $i++){
	            $clause .= $fieldnames[$i]."  = '".$values[$i]."'  AND  ";
	        }
	        
	        $clause .=  $lastfield." = '".$lastvalue."' ";
	        
	        return $clause;
	        
	    }

	    public function setBindedAssignment($data){

	        $clause = "";
	        $fieldnames = array_keys($data);
	        $lastfield = array_pop($fieldnames);
	        $values = array_values($data);
	        $lastvalue = array_pop($data);
	                
	        for($i = 0; $i < count($fieldnames) ; $i++){
	            $clause .= $fieldnames[$i]."  = :". $fieldnames[$i]." ,  ";
	        }
	        
	        $clause .=  $lastfield." = :".$lastfield." ";
	        
	        return $clause;

	    }


	    public function prepareBindings($data){

	        $fieldnames = array_keys($data);
	        // $lastfield = array_pop($fieldnames);
	        $values = array_values($data);
	        // $lastvalue = array_pop($data);

	        $bindedArr = array();

	        for($i = 0; $i < count($fieldnames) ; $i++){
	            $bindedArr[':'.$fieldnames[$i]] = $values[$i];
	        }

	        return $bindedArr;
	    }
	    
	    public function set_Binded_WhereClause($data){
	        $clause = "";
	        $fieldnames = array_keys($data);
	        $lastfield = array_pop($fieldnames);
	        $values = array_values($data);
	        $lastvalue = array_pop($data);
	        
	        $clause .= " WHERE ";
	                
	        for($i = 0; $i < count($fieldnames) ; $i++){
	            $clause .= $fieldnames[$i]."  = :".$fieldnames[$i]."  AND  ";
	        }
	        
	        $clause .=  $lastfield." = :".$lastfield." ";
	        
	        return $clause;
	        
	    }
	}


?>