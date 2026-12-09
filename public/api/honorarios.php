<?php
// Formulário "Honorários de sucumbência" do site Poursuite (PHP 7.4+).
// Envia os dados para o e-mail de contato pela própria hospedagem.
declare(strict_types=1);

const TO = 'contato@poursuite.com.br';
const FROM = 'contato@poursuite.com.br';
const THANKS = '/mensagem-enviada/';
const BACK = '/honorarios-de-sucumbencia/?erro=1#enviar';

function reply(bool $ok, int $status = 200): void
{
    $json = isset($_SERVER['HTTP_ACCEPT']) && strpos($_SERVER['HTTP_ACCEPT'], 'application/json') !== false;
    if ($json) {
        http_response_code($ok ? 200 : $status);
        header('Content-Type: application/json');
        echo json_encode(['ok' => $ok]);
    } else {
        header('Location: ' . ($ok ? THANKS : BACK), true, 303);
    }
    exit;
}

function field(string $k, int $max, bool $multiline = false): string
{
    $v = isset($_POST[$k]) ? trim((string) $_POST[$k]) : '';
    $v = str_replace(["\r\n", "\r"], "\n", $v);
    if (!$multiline) {
        $v = preg_replace('/\n+/', ' ', $v);
    }
    return mb_substr($v, 0, $max);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST', true, 405);
    exit;
}

// Armadilha para robôs
if (!empty($_POST['website'])) {
    reply(true);
}

$volume = field('volume', 40);
$processo = field('processo', 30);
$valor = field('valor', 40);
$fase = field('fase', 120);
$transito = field('transito', 20);
$tipo = field('tipo_devedor', 40);
$devedor = field('devedor', 160);
$obs = field('observacoes', 3000, true);
$modalidade = field('modalidade', 60);
$name = field('name', 120);
$oab = field('oab', 30);
$email = field('email', 160);
$phone = field('phone', 40);
$consent = ($_POST['consent'] ?? '') === 'yes';

$digits = preg_replace('/\D/', '', $processo);
if (
    strlen($digits) !== 20 || $valor === '' || $fase === '' || $transito === '' || $tipo === '' || $modalidade === ''
    || $name === '' || $oab === '' || !filter_var($email, FILTER_VALIDATE_EMAIL) || !$consent
) {
    reply(false, 422);
}

$cnj = substr($digits, 0, 7) . '-' . substr($digits, 7, 2) . '.' . substr($digits, 9, 4) . '.'
    . substr($digits, 13, 1) . '.' . substr($digits, 14, 2) . '.' . substr($digits, 16, 4);

$lote = $volume === 'Carteira de processos';
$subject = ($lote ? 'Carteira de honorários de sucumbência: ' : 'Honorários de sucumbência: ') . "$cnj ($modalidade)";
$body = "Novo envio pela página de honorários de sucumbência\n\n"
    . ($lote ? "CARTEIRA (pedir a planilha completa na resposta)\n" : "PROCESSO\n")
    . ($lote ? "Processo de exemplo: $cnj\n" : "Número: $cnj\n")
    . ($lote ? "Valor total aproximado: $valor\n" : "Valor aproximado: $valor\n")
    . "Fase: $fase\n"
    . "Trânsito em julgado (aprox.): $transito\n\n"
    . "DEVEDOR\n"
    . "Tipo: $tipo\n"
    . "Nome: " . ($devedor ?: '-') . "\n\n"
    . "MODALIDADE\n$modalidade\n\n"
    . "ADVOGADO\n"
    . "Nome: $name\nOAB: $oab\nE-mail: $email\nWhatsApp: " . ($phone ?: '-') . "\n\n"
    . "OBSERVAÇÕES\n" . ($obs ?: '-') . "\n\n"
    . "Prazo de resposta prometido: até 5 dias a partir de " . date('d/m/Y') . ".\n";

$headers = [
    'From: Site Poursuite <' . FROM . '>',
    'Reply-To: ' . $email,
    'Content-Type: text/plain; charset=UTF-8',
    'X-Mailer: poursuite-site',
];
$encodedSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
$ok = mail(TO, $encodedSubject, $body, implode("\r\n", $headers), '-f' . FROM);

reply($ok, 502);
