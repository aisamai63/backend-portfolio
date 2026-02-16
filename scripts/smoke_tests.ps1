try {
    $base = 'http://localhost:3000'

    Write-Output '== PROJECTS =='
    $projCreate = Invoke-RestMethod -Method Post -Uri "$base/api/projects" -ContentType 'application/json' -Body '{ "title": "SmokeProj", "description": "smoke" }'
    Write-Output (ConvertTo-Json $projCreate -Compress)
    $projId = $projCreate.data.id
    $projGet = Invoke-RestMethod -Method Get -Uri "$base/api/projects/$projId"
    Write-Output ("GET -> " + (ConvertTo-Json $projGet.data -Compress))
    $projUpdate = Invoke-RestMethod -Method Put -Uri "$base/api/projects/$projId" -ContentType 'application/json' -Body '{ "title": "SmokeProj Updated" }'
    Write-Output (ConvertTo-Json $projUpdate -Compress)
    $projDelete = Invoke-RestMethod -Method Delete -Uri "$base/api/projects/$projId"
    Write-Output (ConvertTo-Json $projDelete -Compress)

    Write-Output '== SERVICES =='
    $svcCreate = Invoke-RestMethod -Method Post -Uri "$base/api/services" -ContentType 'application/json' -Body '{ "title": "SmokeService", "description": "smoke" }'
    Write-Output (ConvertTo-Json $svcCreate -Compress)
    $svcId = $svcCreate.data.id
    $svcGet = Invoke-RestMethod -Method Get -Uri "$base/api/services/$svcId"
    Write-Output ("GET -> " + (ConvertTo-Json $svcGet.data -Compress))
    $svcUpdate = Invoke-RestMethod -Method Put -Uri "$base/api/services/$svcId" -ContentType 'application/json' -Body '{ "title": "SmokeService Updated" }'
    Write-Output (ConvertTo-Json $svcUpdate -Compress)
    $svcDelete = Invoke-RestMethod -Method Delete -Uri "$base/api/services/$svcId"
    Write-Output (ConvertTo-Json $svcDelete -Compress)

    Write-Output '== REFERENCES =='
    $rand = [guid]::NewGuid().ToString()
    $refBody = '{ "firstname": "Jane", "lastname": "Smoke", "email": "jane.smoke+' + $rand + '@example.com", "position": "Manager", "company": "Acme" }'
    $refCreate = Invoke-RestMethod -Method Post -Uri "$base/api/references" -ContentType 'application/json' -Body $refBody
    Write-Output (ConvertTo-Json $refCreate -Compress)
    $refId = $refCreate.data.id
    $refGet = Invoke-RestMethod -Method Get -Uri "$base/api/references/$refId"
    Write-Output ("GET -> " + (ConvertTo-Json $refGet.data -Compress))
    $refUpdate = Invoke-RestMethod -Method Put -Uri "$base/api/references/$refId" -ContentType 'application/json' -Body '{ "position": "Senior Manager" }'
    Write-Output (ConvertTo-Json $refUpdate -Compress)
    $refDelete = Invoke-RestMethod -Method Delete -Uri "$base/api/references/$refId"
    Write-Output (ConvertTo-Json $refDelete -Compress)

    Write-Output '== USERS =='
    $userGuid = [guid]::NewGuid().ToString()
    $email = "user.$userGuid@example.com"
    $userBody = '{ "firstname": "John", "lastname": "Smoke", "email": "' + $email + '", "password": "secret123" }'
    $userCreate = Invoke-RestMethod -Method Post -Uri "$base/api/users" -ContentType 'application/json' -Body $userBody
    Write-Output (ConvertTo-Json $userCreate -Compress)
    $userId = $userCreate.data.id
    $userGet = Invoke-RestMethod -Method Get -Uri "$base/api/users/$userId"
    Write-Output ("GET -> " + (ConvertTo-Json $userGet.data -Compress))
    $userUpdate = Invoke-RestMethod -Method Put -Uri "$base/api/users/$userId" -ContentType 'application/json' -Body '{ "firstname": "JohnUpdated" }'
    Write-Output (ConvertTo-Json $userUpdate -Compress)
    $userDelete = Invoke-RestMethod -Method Delete -Uri "$base/api/users/$userId"
    Write-Output (ConvertTo-Json $userDelete -Compress)

    Write-Output 'ALL TESTS DONE'
} catch {
    Write-Output 'ERROR:'
    Write-Output $_.Exception.Message
    exit 1
}
