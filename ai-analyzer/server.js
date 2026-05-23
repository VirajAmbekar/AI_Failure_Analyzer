test.afterEach(async ({ page }, testInfo) => {

 if (testInfo.status !== testInfo.expectedStatus) {

    const payload = {
      error: testInfo.error?.message,
      logs: collectedLogs,
      network: failedRequests
    };

    await fetch('http://localhost:3000/analyze', {
       method: 'POST',
       body: JSON.stringify(payload),
       headers: {
          'Content-Type': 'application/json'
       }
    });
 }
});