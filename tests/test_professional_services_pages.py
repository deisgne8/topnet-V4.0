from pathlib import Path
import re
import unittest


ROOT = Path(__file__).resolve().parents[1]


SERVICES = {
    "Collaboration": ["IP Telephony and VoIP Solutions", "Video Conferencing Systems", "Call Center Solutions"],
    "Low Current": ["Structured Cabling Systems", "Fiber-Optic Cabling and Termination", "Data Network Cabling", "CCTV, IPTV and Video Surveillance", "Access Control Systems", "Time Attendance Systems", "Intrusion Detection and Alarm Systems", "Fire Alarm and Life-Safety Systems", "Environmental and Water-Leak Detection"],
    "IT Consulting": ["Digital Transformation", "IT Strategy", "Enterprise Architecture", "Cloud Readiness"],
    "Infrastructure Projects": ["Datacenter Build", "Server Deployment", "Storage Deployment", "Network Deployment"],
    "Cloud Projects": ["Cloud Migration", "Kubernetes", "Containers", "Automation"],
    "Business Continuity": ["DR Design", "DR Testing", "BCP Development"],
    "Datacenter Services": ["Design", "Facility", "Infrastructure Operations", "Operations"],
}


class ProfessionalServicesDetailPageTests(unittest.TestCase):
    def test_pages_have_wireframe_content_and_shared_assets(self):
        for service, capabilities in SERVICES.items():
            filename = service.lower().replace(" ", "-") + ".html"
            html = (ROOT / filename).read_text()
            self.assertIn(f"<title>{service} | TOPNET</title>", html)
            self.assertIn(f'<h1 id="professional-service-title">{service}</h1>', html)
            self.assertIn(f"What is included in {service}", html)
            self.assertIn(f"What to know before evaluating {service}", html)
            for capability in capabilities:
                self.assertIn(capability, html)
            self.assertIn('href="styles.css', html)
            self.assertIn('src="script.js', html)

    def test_category_and_menu_use_real_detail_routes(self):
        category = (ROOT / "professional-services.html").read_text()
        script = (ROOT / "script.js").read_text()
        service_script = (ROOT / "service-pages.js").read_text()
        for service in SERVICES:
            filename = service.lower().replace(" ", "-") + ".html"
            self.assertIn(f'href="{filename}"', category)
            self.assertIn(f"'{service}': '{filename}'", script)
            self.assertIn(f"'{service}': '{filename}'", service_script)

    def test_existing_internet_connectivity_page_remains_available(self):
        page = ROOT / "internet-connectivity.html"
        self.assertTrue(page.is_file())
        self.assertIn("Internet Connectivity", page.read_text())


if __name__ == "__main__":
    unittest.main()
