<?php


    set_time_limit(0);
    ini_set('allow_url_fopen',1);
    ini_set('display_errors', 1);
    ini_set('display_startup_errors', 1);
    error_reporting(E_ALL);

    header('Content-Type: application/json');
    header('Access-Control-Allow-Origin:*');
    header("Access-Control-Allow-Headers: Content-Type");
    header("Access-Control-Allow-Methods: GET, POST, OPTIONS");

    date_default_timezone_set("Asia/Manila");

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    //GET POST PARAMETERS
    $post_data = file_get_contents('php://input'); 
    $_POST = json_decode($post_data, true);
    $_REQUEST = json_decode($post_data, true); 


    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    // --- ACTION 1: SAVE OR UPDATE ACCESS TOKEN ---
    if ($action === 'save_token') {
        $googleId = isset($_REQUEST['google_id']) ? $_REQUEST['google_id'] : '';
        $email = isset($_REQUEST['email']) ? $_REQUEST['email'] : '';
        $accessToken = isset($_REQUEST['access_token']) ? $_REQUEST['access_token'] : '';
        $expiresIn = isset($_REQUEST['expires_in']) ? (int)$_REQUEST['expires_in'] : 3600;

        if ($googleId == '' || $accessToken == '') {
            $messageArr['success'] = false;
            $messageArr['error_msg'] = "Missing token parameters.";
            echo safe_json_encode($messageArr);
            return;
        }

        // Calculate exact future expiration timestamp layout
        $expiresAt = date('Y-m-d H:i:s', time() + $expiresIn);

        // Check if the user record already exists in your table setup
        $sqlCheck = "SELECT * FROM user WHERE googleId = '" . $googleId . "'";
        $statementCheck = $db->query($sqlCheck);
        $resultCheck = $statementCheck->fetchAll();

        if (count($resultCheck) > 0) {
            // User exists -> Update their active token values
            $sqlAction = "UPDATE user SET 
                            accessToken = '" . $accessToken . "', 
                            expiresAt = '" . $expiresAt . "' 
                        WHERE googleId = '" . $googleId . "'";
        } else {
            // New user -> Insert fresh database mapping row
            $sqlAction = "INSERT INTO user (googleId, email, accessToken, expiresAt) 
                        VALUES ('" . $googleId . "', '" . $email . "', '" . $accessToken . "', '" . $expiresAt . "')";
        }

        // Execute the target write queries
        $db->query($sqlAction);

        // Save their Google Unique tracking key internally inside the active PHP Session
        $_SESSION['user_google_id'] = $googleId;

        $messageArr['success'] = true;
        $messageArr['message'] = "Token saved securely.";
        echo safe_json_encode($messageArr);
        return;
    }

    // --- ACTION 2: CHECK TOKEN VALIDITY ---
    else if ($action === 'check_status') {
        // If there is no active server-side session setup token, they are logged out
        if (!isset($_SESSION['user_google_id']) || $_SESSION['user_google_id'] == '') {
            $messageArr['authenticated'] = false;
            $messageArr['reason'] = "No active session found.";
            echo safe_json_encode($messageArr);
            return;
        }

        $googleId = $_SESSION['user_google_id'];

        // Query database to retrieve token details and verify time bounds matching parameters
        $sql = "SELECT accessToken, expiresAt FROM user WHERE googleId = '" . $googleId . "'";
        $statement = $db->query($sql);
        $result = $statement->fetchAll();

        if (count($result) > 0) {
            $row = $result[0];
            $expiresAtTimestamp = strtotime($row['expires_at']);
            
            // Validate if the expiration date is still ahead of our current system clock time
            if (time() < $expiresAtTimestamp) {
                $messageArr['authenticated'] = true;
                $messageArr['access_token'] = $row['access_token'];
                $messageArr['expires_at'] = $row['expires_at'];
                echo safe_json_encode($messageArr);
                return;
            } else {
                $messageArr['authenticated'] = false;
                $messageArr['reason'] = "Token has expired in database.";
                echo safe_json_encode($messageArr);
                return;
            }
        } else {
            $messageArr['authenticated'] = false;
            $messageArr['reason'] = "User not found in database.";
            echo safe_json_encode($messageArr);
            return;
        }
    }
?>