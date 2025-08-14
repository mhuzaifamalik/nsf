<?php

use PHPMailer\PHPMailer\PHPMailer;  
use PHPMailer\PHPMailer\Exception;
if (!class_exists('PHPMailer\PHPMailer\Exception'))
{
require 'PHPMailer-master/src/Exception.php';
require 'PHPMailer-master/src/PHPMailer.php';
require 'PHPMailer-master/src/SMTP.php';
require 'PHPMailer-master/src/OAuth.php';
require 'PHPMailer-master/src/POP3.php';
require __DIR__ . '/vendor/autoload.php';
}


$username = $_POST["name"];
$email = $_POST["email"];
$phone = $_POST["phone"];
$msg = $_POST["message"];
$packages = $_POST["pkg"];
    
//if(isset($_POST["submit"])){
    
$mail = new PHPMailer(true);     
$mail->isSMTP();
$mail->Host = 'smtp.office365.com';
$mail->Port       = 587;
$mail->SMTPSecure = 'tls';
$mail->SMTPAuth   = true;
$mail->Username = 'info@metaversstudios.com';
$mail->Password = 'CFizs105';
$mail->SetFrom('info@metaversstudios.com', 'Contact Us');
$mail->addAddress('info@metaversstudios.com', 'ToEmail');
$mail->IsHTML(true);

$mail->Subject = 'shopify-lp';

$message=' <table width="100%" border="1" style="font-size:14px; font-family:arial;" cellspacing="0" cellpadding="3">
<tr>
<td>Name</td>
<td>'.$username .'</td>
</tr>
<tr>
<td>Email</td>
<td>'.$email.'</td>
</tr>
<tr>
<tr>
<td>Phone Number</td>
<td>'.$phone.'</td>
</tr>
<tr>
<td>Message</td>
<td>'.$msg.'</td>
</tr>
<tr>
<td>packages</td>
<td>'.$packages.'</td>
</tr>
</table>';

$mail->Body    = $message;



if($mail->send()) {
    header('Location:https://gulamaneahlebait.com/contactus?message=Thank You For Contacting Us');
} else {
echo "successfully sent";
}

//}

?>
