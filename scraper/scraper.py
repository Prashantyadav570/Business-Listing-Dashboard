import requests                    #download the html of a webpage
from bs4 import BeautifulSoup      #Read the html and lets us extract the data
import pandas as pd                #store the scraped data and saves it as csv
import time                        #used to pause between request

print("Scraper is ready!")

import requests
from bs4 import BeautifulSoup

url = "https://www.yellowpages.com/search?search_terms=restaurant&geo_location_terms=New+York"

headers = {
    "User-Agent": "Mozilla/5.0"
}

response = requests.get(url, headers=headers)

print(response.status_code)