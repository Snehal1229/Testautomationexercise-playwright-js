/**
 * Handles AutomationExercise queue/full load issue
 * 
 */

async function handleQueueIfPresent(page, maxRetries = 3) {
  const queueMessage = page.locator('h2', {
    hasText: 'This website is under heavy load'
  });

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    if (await queueMessage.isVisible({ timeout: 3000 })) {
      console.warn(
        `Queue page detected. Retrying... (${attempt}/${maxRetries})`
      );
      await page.reload();
      await page.waitForLoadState('domcontentloaded');
    } else {
      // Site is accessible
      return;
    }
  }

  throw new Error(
    'Website remained under heavy load after multiple retries'
  );
}

module.exports = { handleQueueIfPresent };