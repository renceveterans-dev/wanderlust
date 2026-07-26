<?php

    set_time_limit(0);
    ini_set('allow_url_fopen',1);
    ini_set('display_errors', 1);
    ini_set('display_startup_errors', 1);
    error_reporting(E_ALL);

    header('Content-Type: application/json');
    header('Access-Control-Allow-Origin:*');
    header('Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With');
    header('Access-Control-Allow-Methods: POST, GET, OPTIONS');
    date_default_timezone_set("Asia/Manila");

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    $messageArr = array();

    try {

        $database = new Connection();
        $db = $database->openConnection();

        $search = isset($_GET['search']) ? trim($_GET['search']) : '';

        // Default date range: current month
        $defaultStartDate = date('Y-m-01');
        $defaultEndDate = date('Y-m-t');

        $startDate = isset($_GET['startDate']) && $_GET['startDate'] != ''
            ? $_GET['startDate']
            : $defaultStartDate;

        $endDate = isset($_GET['endDate']) && $_GET['endDate'] != ''
            ? $_GET['endDate']
            : $defaultEndDate;

        $startDateTime = $startDate;
        $endDateTime = $endDate;

        $whereSql = "WHERE id > 0 
                    AND deleted = 0 
                    AND DATE(startDate) BETWEEN :startDate AND :endDate";

        $params = array(
            ':startDate' => $startDateTime,
            ':endDate' => $endDateTime
        );

        if ($search != '') {
            $whereSql .= " AND (
                CAST(id AS CHAR) LIKE :search
                OR guestName LIKE :search
                OR guestEmail LIKE :search
                OR title LIKE :search
            )";

            $params[':search'] = '%' . $search . '%';
        }

        $sql = "SELECT * 
                FROM booking 
                $whereSql
                ORDER BY id DESC";

        $statement = $db->prepare($sql);

        foreach ($params as $key => $value) {
            $statement->bindValue($key, $value, PDO::PARAM_STR);
        }

        $statement->execute();

        $result = $statement->fetchAll(PDO::FETCH_ASSOC);

        // ==================================================
        // DYNAMIC MULTI-ROW PROCESSING LOOP
        // ==================================================
        // Note the '&' before $booking - this allows us to modify $result directly
        foreach ($result as &$booking) {
            
            // 1. Extract and decode the terms specific to THIS booking row
            $termsString = isset($booking['termsOfPaymentList']) ? $booking['termsOfPaymentList'] : '';
            $termsArray = json_decode($termsString, true);

            // 2. Set the default fallback values for THIS row
            $bookingStatus = 'Pending'; 
            $bookingStatusMessage = ''; 

            // 3. Scan the terms array for a 'Paid' status
            if (!empty($termsArray) && is_array($termsArray)) {
                foreach ($termsArray as $term) {
                    if (isset($term['status']) && strtolower(trim($term['status'])) === 'paid') {
                        $bookingStatus = 'Confirmed';
                        $bookingStatusMessage = $term['title'] . ' is paid.'; 
                        break; // Break the inner loop, move to the next booking row
                    }
                }
            }

            // 4. Inject the keys directly into the current booking row
            $booking['bookingStatus'] = $bookingStatus;
            $booking['bookingStatusMessage'] = $bookingStatusMessage;
        }
        unset($booking); // Good practice: break the reference link after the loop
            

        $messageArr['success'] = true;
        $messageArr['data'] = $result;
        $messageArr['filter'] = array(
            'startDate' => $startDate,
            'endDate' => $endDate,
            'search' => $search
        );

        echo safe_json_encode($messageArr);

    } catch (Exception $e) {

        echo json_encode(array(
            'success' => false,
            'message' => $e->getMessage()
        ));

    }

?>