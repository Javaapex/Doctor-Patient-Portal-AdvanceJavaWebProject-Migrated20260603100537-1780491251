import java.net.URI;
import org.junit.jupiter.api.Test;
import org.openqa.selenium.WebDriver;
import org.openqa.selenium.chrome.ChromeOptions;
import org.openqa.selenium.remote.RemoteWebDriver;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNotNull;

class GeneratedSeleniumFunctionalTest {
    @Test
    void legacyHomePageLoads() throws Exception {
        String remoteUrl = System.getenv().getOrDefault("SELENIUM_REMOTE_URL", "http://localhost:4444/wd/hub");
        String baseUrl = System.getenv().getOrDefault("BASE_URL", "http://localhost:56425");
        WebDriver driver = new RemoteWebDriver(URI.create(remoteUrl).toURL(), new ChromeOptions());
        try {
            driver.get(baseUrl + "/");
            assertNotNull(driver.getPageSource());
            assertFalse(driver.getPageSource().isBlank());
        } finally {
            driver.quit();
        }
    }
}
