
### Starting the Environment

Steps:
1. Start Docker Desktop
2. Run start-n8n.bat
3. Open your browser and navigate to `http://localhost:5678

## 📊 Templates

### Content Generation Pipeline

The `Templates/linkedin_job_search/` directory contains a complete workflow for linked in job search:

**Workflow Features**:
1. When clicking ‘Execute workflow’: Manual trigger node
2. Linkedin remote JD: Copy your Linkedin job searching URL from linked in and paste into this node
3. Linkedin Scraper: Job scraper by Apify, this will return the list job scraped from linked in and return in JSON format
4. Filter: Filter applicants count and job titles
5. Parsing JD: Parsing the job description and get the only the information needed
6. Basic Cleasing 1: Split required applicant location and job requirements from job description
7. Filter Location: Filter the applicant location required
8. Refortmat output: Write the job list into an array before exporting to google sheet
9. Export to GoogleSheet: Export data to google sheet


**To Use**:
1. Import `My workflow.json.json` into n8n
2. Configure Apify credentials and parameters in node 'Linkedin Scraper'
	- Create an Apify account, each account will have free $5 per month
	- Configure Apify credentials: Get 'Personal API tokens' and copy it to use for authentication in this node
	- In Apify: Search a scraper you want to use, run it once and get JSON script
	- Copy and paste JSON script from Apify to 'Input JSON' in this node
3. Create a GoogleSheet and deploy a web app script
	- Create a googlesheet: check template GoogleSheet Template.xlsx
	- Opend googlesheet on web and Click Extenstion -> App Scripts -> copy script from WebAppScript.js & paste 
		-> deploy (Description: Your App name, Execute as: your gmail, Who has access: Anyone)
			-> copy Web app URL and pase to URL part in this node
4. Adjust parameters as needed and run the flow

**Last Updated**: Apr 30, 2026  
**n8n Version**: 2.4.6
