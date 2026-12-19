<?php
/**
 * Keyblocks — simple form handler (contact, appointment, careers, newsletter).
 * Update $to / $from to match your mailbox. Works on Hostinger with PHP mail().
 */
header('Content-Type: application/json');
if ($_SERVER['REQUEST_METHOD'] !== 'POST') { http_response_code(405); echo json_encode(['ok'=>false]); exit; }

$to   = 'info@keyblocksstrategy.com';
$from = 'no-reply@keyblocksstrategy.com';

function clean($v){ return trim(strip_tags(str_replace(["\r","\n"],' ', (string)$v))); }

$type  = clean($_POST['form_type'] ?? 'Website Enquiry');
$email = filter_var($_POST['email'] ?? '', FILTER_VALIDATE_EMAIL);
if (!$email) { http_response_code(422); echo json_encode(['ok'=>false,'error'=>'Invalid email']); exit; }

// Honeypot-style basic spam guard
if (!empty($_POST['website_url'])) { echo json_encode(['ok'=>true]); exit; }

$labels = ['name'=>'Name','email'=>'Email','phone'=>'Phone','company'=>'Company','website'=>'Website','industry'=>'Industry',
  'service'=>'Service','meeting_type'=>'Meeting type','date'=>'Preferred date','time'=>'Preferred time','position'=>'Position',
  'experience'=>'Experience','portfolio'=>'Portfolio','message'=>'Message','consent'=>'Consent'];
$body = "New {$type} from keyblocksstrategy.com\n\n";
foreach ($labels as $k=>$l) {
  if (isset($_POST[$k]) && $_POST[$k] !== '') {
    $val = $k === 'message' ? trim(strip_tags($_POST[$k])) : clean($_POST[$k]);
    $body .= str_pad($l.':', 16) . $val . "\n";
  }
}
$body .= "\nIP: " . ($_SERVER['REMOTE_ADDR'] ?? '') . "\nTime: " . date('d-m-Y H:i');

$subject = "[Keyblocks] {$type}" . (!empty($_POST['name']) ? ' - ' . clean($_POST['name']) : '');
$headers = "From: Keyblocks Website <{$from}>\r\nReply-To: {$email}\r\n";

// Attach CV if uploaded (careers form)
if (!empty($_FILES['cv']['tmp_name']) && is_uploaded_file($_FILES['cv']['tmp_name'])) {
  $ext = strtolower(pathinfo($_FILES['cv']['name'], PATHINFO_EXTENSION));
  if (in_array($ext, ['pdf','doc','docx']) && $_FILES['cv']['size'] <= 5*1024*1024) {
    $boundary = md5(uniqid());
    $headers .= "MIME-Version: 1.0\r\nContent-Type: multipart/mixed; boundary=\"{$boundary}\"\r\n";
    $file = chunk_split(base64_encode(file_get_contents($_FILES['cv']['tmp_name'])));
    $name = preg_replace('/[^A-Za-z0-9._-]/', '_', $_FILES['cv']['name']);
    $body = "--{$boundary}\r\nContent-Type: text/plain; charset=UTF-8\r\n\r\n{$body}\r\n"
          . "--{$boundary}\r\nContent-Type: application/octet-stream; name=\"{$name}\"\r\nContent-Transfer-Encoding: base64\r\nContent-Disposition: attachment; filename=\"{$name}\"\r\n\r\n{$file}\r\n--{$boundary}--";
  }
} else {
  $headers .= "Content-Type: text/plain; charset=UTF-8\r\n";
}

$sent = @mail($to, $subject, $body, $headers);
http_response_code($sent ? 200 : 500);
echo json_encode(['ok'=>$sent]);
