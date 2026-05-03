<?php 
namespace App\Services;

use GuzzleHttp\Client;

class ZKTService
{
    protected $client;

    public function __construct(Client $client)
    {
        $this->client = $client;
    }

    public function fetchAttendanceData()
    {
        // Send request to your ZKT device (either via SDK or HTTP)
        $response = $this->client->get('ZKT_DEVICE_URL');
        return json_decode($response->getBody()->getContents(), true);
    }
}
