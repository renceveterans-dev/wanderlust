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

    // 3. FIXED: Handle the OPTIONS preflight request early
    if ($_SERVER['REQUEST_METHOD'] == 'OPTIONS') {
        // Exit early with a 200 OK status code so the browser knows it can proceed with the real request
        http_response_code(200);
        exit();
    }

    // Tell the browser the actual response payload format
    header('Content-Type: application/json');
    date_default_timezone_set("Asia/Manila");

    // ... rest of your code (include files, DB connection, query logic)

    include_once 'database/configuration.php';
    include_once 'database/connection.php';
    include_once 'utils/general_functions.php';
    include_once 'utils/myquery.php';

    //GET POST PARAMETERS
    $post_data = file_get_contents('php://input'); 
    $_POST = json_decode($post_data,  true);
    $_REQUEST = json_decode($post_data,  true);
   
    $id  = isset($_REQUEST['id']) ? trim($_REQUEST['id']) : 0;
    $title  = isset($_REQUEST['title']) ? $_REQUEST['title']: "title";
    $description = isset($_REQUEST['description']) ? $_REQUEST['description'] : '';
    $bookingReference = isset($_REQUEST['itineraryBookingReference']) ? $_REQUEST['itineraryBookingReference'] : '';
    $label = isset($_REQUEST['label']) ? $_REQUEST['label'] : 'label';
    $tourCategoryId = isset($_REQUEST['tourCategoryId']) ? $_REQUEST['tourCategoryId'] : 1;
    $tourTypeId = isset($_REQUEST['tourTypeId']) ? $_REQUEST['tourTypeId'] : 1;
    $itineraryList = isset($_REQUEST['itineraryList']) ? $_REQUEST['itineraryList'] : 1;
    $itineraryInclusion = isset($_REQUEST['itineraryInclusion']) ? $_REQUEST['itineraryInclusion'] : 1;
    $itineraryAdvanceRateList = isset($_REQUEST['itineraryAdvanceRateList']) ? $_REQUEST['itineraryAdvanceRateList'] : '';
    $itineraryBreakdown = isset($_REQUEST['itineraryBreakdown']) ? $_REQUEST['itineraryBreakdown'] : '';
    $guestCount = isset($_REQUEST['guestCount']) ? $_REQUEST['guestCount'] : 0;
    $adult = isset($_REQUEST['adult']) ? $_REQUEST['adult'] : 0;
    $child = isset($_REQUEST['child']) ? $_REQUEST['child'] : 0;
    $infant = isset($_REQUEST['infant']) ? $_REQUEST['infant'] : 0;
    $guestName = isset($_REQUEST['guestName']) ? $_REQUEST['guestName'] : '';
    $guestEmail = isset($_REQUEST['guestEmail']) ? $_REQUEST['guestEmail'] : '';
    $guestPhone = isset($_REQUEST['guestPhone']) ? $_REQUEST['guestPhone'] : '';
    $guestList = isset($_REQUEST['guestList']) ? $_REQUEST['guestList'] : '';
    $remarks = isset($_REQUEST['remarks']) ? $_REQUEST['remarks'] : '';
    $status = isset($_REQUEST['status']) ? $_REQUEST['status'] : '';    

    $startDate = isset($_REQUEST['startDate']) ? $_REQUEST['startDate'] : 5;
    $endDate = isset($_REQUEST['endDate']) ? $_REQUEST['endDate'] : 4;

    $flightArrival = isset($_REQUEST['flightArrival']) ? $_REQUEST['flightArrival'] : "";
    $flightDeparture = isset($_REQUEST['flightDeparture']) ? $_REQUEST['flightDeparture'] : "";
    $pickupTime = isset($_REQUEST['pickupTime']) ? $_REQUEST['pickupTime'] : "";
    $dropoffTime = isset($_REQUEST['dropoffTime']) ? $_REQUEST['dropoffTime'] : "";
    $pickupLocation = isset($_REQUEST['pickupLocation']) ? $_REQUEST['pickupLocation'] : "";
    $dropoffLocation = isset($_REQUEST['dropoffLocation']) ? $_REQUEST['dropoffLocation'] : "";

    $backgroundColor = isset($_REQUEST['backgroundColor']) ? $_REQUEST['backgroundColor'] : "";
    $packageItemList = isset($_REQUEST['packageItemList']) ? $_REQUEST['packageItemList'] : 1;
    $packageRate = isset($_REQUEST['packageNetRate']) ? $_REQUEST['packageNetRate'] : 1;
    $packagePerPersonRate = isset($_REQUEST['packagePerPersonRate']) ? $_REQUEST['packagePerPersonRate'] : 0;
    $termsOfPaymentList = isset($_REQUEST['termsOfPaymentList']) ? $_REQUEST['termsOfPaymentList'] : 0;
    $tourCategoryId = isset($_REQUEST['tourCategoryId']) ? $_REQUEST['tourCategoryId'] : 0;

    $packageIncome = isset($_REQUEST['packageIncome']) ? $_REQUEST['packageIncome'] : 0;
    $reports = isset($_REQUEST['reports']) ? $_REQUEST['reports'] : "";

    $messageArr = array();
    $database = new Connection();
    $db = $database->openConnection();

    $data = array();
    $where = array();

    $data['id'] = $id;
    $data['title'] = $title;
    $data['label'] = $label;
    $data['bookingReference'] = $bookingReference;
    $data['description'] = $description;
    $data['startDate'] = @date("Y-m-d H:i:s", strtotime($startDate));
    $data['endDate'] = @date("Y-m-d H:i:s", strtotime($endDate));
    $data['backgroundColor'] = $backgroundColor;

    $data['tourCategoryId'] = $tourCategoryId;
    $data['tourTypeId'] = $tourTypeId;

    $data['guestCount'] = $guestCount;
    $data['adult'] = (int) $adult;
    $data['child'] = (int) $child;
    $data['infant'] = (int) $infant;
    $data['guestName'] = $guestName;
    $data['guestEmail'] = $guestEmail;
    $data['guestPhone'] = $guestPhone;

    // We preserve the array formatting safely for the parent table column tracking
    $data['guestList'] = stripslashes(json_encode($guestList, true));
    $data['remarks'] = $remarks;

    $data['flightArrival'] = @date("Y-m-d H:i:s", strtotime($flightArrival));
    $data['flightDeparture'] = @date("Y-m-d H:i:s", strtotime($flightDeparture));
    $data['pickupTime'] = @date("H:i:s", strtotime($pickupTime));
    $data['dropoffTime'] = @date("H:i:s", strtotime($dropoffTime));
    $data['pickupLocation'] = $pickupLocation;
    $data['dropoffLocation'] = $dropoffLocation;

    $data['itineraryList'] = stripslashes(json_encode($itineraryList, true));
    $data['itineraryInclusion'] = stripslashes(json_encode($itineraryInclusion, true));
    $data['itineraryAdvanceRateList'] = stripslashes(json_encode($itineraryAdvanceRateList, true));
    $data['termsOfPaymentList'] =  stripslashes(json_encode($termsOfPaymentList, true));
    $data['packageItemList'] =  stripslashes(json_encode($packageItemList, true));
    $data['reports'] =  stripslashes(json_encode($reports, true));
    $data['packageIncome'] = (float) $packageIncome;
    $data['packageRate'] = (double) $packageRate;
    $data['packagePerPersonRate'] = (double) $packagePerPersonRate;
    $data['tourCategoryId'] = (int) $tourCategoryId;
    $data['modifiedBy'] = 1;
    $data['modified'] = @date("Y-m-d H:i:s");
    $data['status'] = $status;
   
    $where['id'] = $id;

    $myQuery = new MyQuery();
    $myQuery->prepare();

    $myQuery->executeQuery("booking", $data, MyQuery::UPDATE, $where);

    // ==========================================
    // FIXED CODE: SAVE TO YOUR guest_list TABLE
    // ==========================================

    // Clean check: If it's a string, decode it. If it's already an array, skip decoding.
    if (!is_array($guestList) && !empty($guestList)) {
        $guestList = json_decode(stripslashes($guestList), true);
    }

    if (!empty($guestList) && is_array($guestList) && $id > 0) {

        try {
            // Force PDO to throw clear errors if it encounters an issue
            $db->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

            // 1. Clear previous guests mapped to this booking
            $deleteSql = "DELETE FROM guest_list WHERE bookingId = :bookingId";
            $deleteStmt = $db->prepare($deleteSql);
            $deleteStmt->execute([':bookingId' => $id]);

            // 2. Prepare the insert matching your database schema column names
            $insertSql = "INSERT INTO guest_list 
                            (bookingId, firstname, LastName, birthdate, age, address, contactNumber, email, label, deleted, modifiedBy, createdBy) 
                          VALUES 
                            (:bookingId, :firstname, :LastName, :birthdate, :age, :address, :contactNumber, :email, :label, 0, 1, 1)";
            $insertStmt = $db->prepare($insertSql);

            $successCount = 0;

            // 3. Loop through data elements using your exact array keys
            foreach ($guestList as $index => $guest) {
                
                // Get the combined guestName from your payload
                $fullGuestName = isset($guest['guestName']) ? trim($guest['guestName']) : '';
                
                // Dynamically split "Laurence Vegerano" into a firstname and LastName
                $nameParts = explode(' ', $fullGuestName, 2);
                $fName     = isset($nameParts[0]) ? $nameParts[0] : $fullGuestName;
                $lName     = isset($nameParts[1]) ? $nameParts[1] : '';

                // Fallback column parsing matching your exact keys
                $age     = isset($guest['age']) ? trim($guest['age']) : '';
                $address = isset($guest['address']) ? trim($guest['address']) : '';
                $phone   = isset($guest['contact']) ? trim($guest['contact']) : ''; // Matches your payload key 'contact'
                
                // Keys not present in your payload defaulted safely
                $bDate   = '0000-00-00'; 
                $email   = '';
                $label   = 'Adult';

                // Ensure we don't process completely blank payload rows
                if (!empty($fullGuestName)) {
                    
                    $insertStmt->execute([
                        ':bookingId'     => $id,
                        ':firstname'     => $fName,
                        ':LastName'      => $lName,
                        ':birthdate'     => $bDate,
                        ':age'           => $age,
                        ':address'       => $address,
                        ':contactNumber' => $phone,
                        ':email'         => $email,
                        ':label'         => $label
                    ]);

                    if ($insertStmt->rowCount() > 0) {
                        $successCount++;
                    }
                } else {
                    //echo " -> Skipped index [" . $index . "]: guestName property was empty.\n";
                }
            }

        } catch (PDOException $e) {
            echo "CRITICAL DATABASE ERROR: " . $e->getMessage() . "\n";
            error_log("Error saving to guest_list: " . $e->getMessage());
        }
    }
    // ==========================================

    $sql = "SELECT * FROM booking WHERE id = ". $id." AND title = '".$title."'";

    $statement = $db->query($sql); 
    $result = $statement ->fetchAll();

    if(count($result) == 0 ){
        $messageArr['data'] = [];
        $messageArr['status'] = "error";
        $messageArr['message'] = "0 Results";
        echo safe_json_encode( $messageArr);
        return;
    }

    $data = $result;
    $messageArr['data'] = $data;
    $messageArr['status'] = "success";
    $messageArr['message'] = "Update Booking successfully updated.";
    echo safe_json_encode( $messageArr);
        
?>