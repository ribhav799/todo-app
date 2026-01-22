# 🛠️ Watsonx Orchestrate ADK Tutorial

## 📋 Requirements

* Python **3.11** or later must be installed.
  To verify your version, run:

```bash
python --version
```
if that doesn't work try this command:
```bash
python3 --version
```

---

## 🚀 Setup Steps

### **1. Create and activate a virtual environment**

From your project root directory, run:

```bash
python -m venv .venv
source .venv/bin/activate
```

### **2. Install the Orchestrate ADK**

```bash
pip install ibm-watsonx-orchestrate
```

---

### **3. Configure your Orchestrate environment**

Run the following command to add and activate your environment:

```bash
orchestrate env add -n <environment-name> -u <service-instance-url> --type ibm_iam --activate
```

* Replace `<environment-name>` with a name you'll remember.
* Replace `<service-instance-url>` with the one from your IBM Cloud instance. Follow [these instructions](https://developer.watson-orchestrate.ibm.com/getting_started/installing) (Step 2 → IBM Cloud) if you’re unsure.

For this tutorial, use the following command:

```bash
orchestrate env add -n wxo-adk-cop-session -u https://api.eu-gb.watson-orchestrate.cloud.ibm.com/instances/47ccdbf6-7f20-41c7-bd8d-6d3277cba6fa -t ibm_iam --activate
```

To confirm that the environment was created run:
```bash
orchestrate env list
```

You'll be prompted to enter your API key — use the one provided by your instructor.

#### 🔑 Creating an API Key (For Personal IBM Cloud Accounts)
If you have your own IBM Cloud account, you should create an API key to authenticate your environment.
Follow these steps:

- Go to cloud.ibm.com and log in.
- Select the correct account (if you have access to multiple).
- Navigate to **Manage > Access (IAM)**.
- Click on **API keys** in the sidebar.
- Click **Create +** to generate a new API key.
- Make sure to save the key securely — you will need it every time you activate your environment.

To re-activate the environment in future sessions:

```bash
orchestrate env activate wxo-adk-cop-session
```

Again, you'll need to input the API key.

---

### **4. Rename tools with your initials (to avoid conflicts)**

Since we’re working in a shared TechZone environment, all tools should have a **unique identifier** (your initials).

👉 Example: If your name is *John Smith*, change `find_nearest_branches_lola` to `find_nearest_branches_lola_JS`.

#### 🧪 Files to update
For that, update the following files:

* [`./meeting_helper/tools/branch_locator.py`](./meeting_helper/tools/branch_locator.py) → line 25
* [`./meeting_helper/tools/find_available_meeting.py`](./meeting_helper/tools/find_available_meeting.py) → line 5
* [`./mortgage_calculator/tools/calculate_mortgage_affordability.py`](./mortgage_calculator/tools/calculate_mortgage_affordability.py) → line 5
* [`./mortgage_calculator/tools/gross_calculator.py`](./mortgage_calculator/tools/gross_calculator.py) → line 53

💡 You'll need to reflect these renamed tool names later — see Step 10: Customize and import your agents.

---

### **5. Install tool dependencies**

```bash
pip install -r requirements.txt
```

---

### **6. Import your Python tools**

Run the following commands to import tools into Orchestrate:

```bash
orchestrate tools import -f ./mortgage_calculator/tools/calculate_mortgage_affordability.py -k python

orchestrate tools import -f ./mortgage_calculator/tools/gross_calculator.py -k python

orchestrate tools import -f ./meeting_helper/tools/branch_locator.py -k python -r ./meeting_helper/tools/requirements.txt

orchestrate tools import -f ./meeting_helper/tools/find_available_meeting.py -k python
```

---

### **7. Import the OpenAPI tool**

For the helper agent we need to import the tool via an OpenAPI spec:

```bash
orchestrate tools import -f ./helper/tools/openapi_spec.yaml -k openapi
```

---


### **8. Import the Knowledge Base**
Just like tools and agents, knowledge bases must have **unique names** in a shared environment. 

You should update with your initials the following line:

* [`./mortgage_rag/knowledge_base/knowledge_base.py`](./mortgage_rag/knowledge_base/knowledge_base.py) → line 4

Then tou can import it using the CLI:

```bash
orchestrate knowledge-bases import -f ./mortgage_rag/knowledge_base/knowledge_base.py
```

---

### **9. Configure and import the JIRA agent**

This is a prebuilt agent that requires additional setup:

You need to find the prebuilt tool that we'll be using:

```bash
orchestrate tools list
```

Locate the tool name like `create_an_issue_{id}` and use this full name in the agent YAML:
→ [`./JIRA/jira_agent.yaml`](./JIRA/jira_agent.yaml) line 24


Note: If you cannot find the tool in the list, then you should go to Orchestrate in your browser, and then **Build > Agent Builder**. Click on **All tools**, then **Discover**. At the search bar, type *Jira*, press enter and then select the one that says **Create an issue in Jira**. Then click on **Details** and then click on **Issue Manager** agent. Finally, click on **Use as template**. If you try to list the tools again through the command line, you should be able to see the tool.

#### 🔍 Can't Find the JIRA Tool?

Note: If you cannot find the tool using the CLI (orchestrate tools list), try the following steps in the Orchestrate UI:

- Open Orchestrate in your browser.
- Navigate to **Build > Agent Builder**.
- Click on **All tools**, then go to the **Discover**.
- In the search bar, type Jira and press Enter.
- Look for the tool named **Create an issue in Jira**.
- Click the **Details** tab, then click on the **Issue Manager** agent.
- Finally, click **Use as template**.

After completing these steps, try running the CLI command again:
```bash
orchestrate tools list
```
You should now be able to see the JIRA tool in the list.

<!-- #### b. [Optional] Create JIRA connection credentials

*Only if you're using your own Orchestrate instance.*

Set up an account for JIRA and create a JIRA API key in the JIRA ui navigate to account `settings/security/create_and_manage_API_tokens`.

![jira_connection](./images/jira_connection.png)

List all connections and find the one that looks like `jira_key_value_ibm_{id}`. -->


<!-- ```bash
orchestrate connections configure --app-id jira_basic_ibm_{id} --env live --kind basic --type team --url {jira_base_url}

orchestrate connections set-credentials --app-id jira_key_value_ibm_{id} --env live -e Base_Url={jira_base_url} -u {username} -p {password}

```

➡️ For the shared TechZone instance, this step is **already done**. -->

---

### **10. Customize and import your agents**

#### 🧠 Understanding Agent YAMLs

Before you start customizing and importing agents, take a moment to explore the YAML files to understand how agents are configured.

Each agent YAML defines the behavior, collaborators, tools, and logic of that agent. For example, the orchestrator_agent_lola.yaml includes the following structure:
``` yaml
kind: native
name: orchestrator_agent_lola
display_name: Mortgage Agent
description: Central agent that helps customers with all banking-related queries by coordinating specialized agents.
...
llm: watsonx/meta-llama/llama-3-2-90b-vision-instruct
instructions: |-
  You are the orchestrator agent responsible for helping customers with banking-related queries...
```

Here's a quick breakdown of key sections:

`kind / name / display_name`: Defines the type and identity of the agent.

`description`: High-level explanation of the agent's purpose.

`llm`: Indicates which LLM is used to generate responses.

- You can view available models with:

    ```bash 
    orchestrate models list
    ```
 - Choose any model listed and update the `llm` field in your YAML accordingly.

`instructions`: Defines the agent's logic — including how and when it uses collaborators or tools.

`collaborators`: Lists other agents it can call.

`tools`: Python, OpenAPI or pre-built tools the agent can invoke.

`chat_with_docs`: Controls knowledge base settings, including retrieval thresholds and fallback messages.

📘 Tip: Reading through these files helps you better understand the orchestration logic and is especially useful if you plan to extend or debug your agents later.


#### a. Rename agents and collaborators (add your initials)
Update agent names, IDs, tool names, and collaborators in:

* [`./helper/agents/LOLA_Helper_Agent_Greeting.yaml`](./helper/agents/LOLA_Helper_Agent_Greeting.yaml) -> lines 2,3
* [`./meeting_helper/agents/meeting_helper.yaml`](./meeting_helper/agents/meeting_helper.yaml) -> lines 2,3,37,39,40
* [`./mortgage_calculator/agents/Mortgage_Calculator_Agent.yaml`](./mortgage_calculator/agents/Mortgage_Calculator_Agent.yaml) -> lines 2,3,28,29
* [`./mortgage_rag/agents/Mortgage_RAG_Agent.yaml`](./mortgage_rag/agents/Mortgage_RAG_Agent.yaml) -> lines 2,3,18
* [`./JIRA/jira_agent.yaml`](./JIRA/jira_agent.yaml) -> lines 2,3
* [`./orchestrator_agent/agents/orchestrator_agent_lola.yaml`](./orchestrator_agent/agents/orchestrator_agent_lola.yaml) -> 2,3,20,21,22,23

✏️  Use your initials in all agent/tool names and make sure collaborators reference your renamed agents to ensure uniqueness.

#### b. Import the agents

Import them **in this order** to resolve dependencies:

```bash
orchestrate agents import -f ./helper/agents/LOLA_Helper_Agent_Greeting.yaml

orchestrate agents import -f ./JIRA/jira_agent.yaml

orchestrate agents import -f ./mortgage_calculator/agents/Mortgage_Calculator_Agent.yaml

orchestrate agents import -f ./mortgage_rag/agents/Mortgage_RAG_Agent.yaml

orchestrate agents import -f ./meeting_helper/agents/meeting_helper.yaml

orchestrate agents import -f ./orchestrator_agent/agents/orchestrator_agent_lola.yaml
```

> **Note:**
>
> * The **JIRA agent** must be imported before the meeting helper (dependency).
> * The **orchestrator agent** should be imported last, as it refers to the other agents.

---

### 11. Export your agents

You can export any agent you've created using the Orchestrate CLI. This is useful for backing up your work or sharing agents with others.
Let's export our main agent:

```bash
orchestrate agents export -n <agent-name> -f mortgage_rag_agent.zip
```

You should replace `<agent-name>` with the name of your Orchestrator agent (it should be in [./orchestrator_agent/agents/orchestrator_agent_lola.yaml](./orchestrator_agent/agents/orchestrator_agent_lola.yaml) line 2)

A zip file should be downloaded in `mortgage_rag_agent.zip` including all the agents and tools that you've just created.

---

### **12. Chat with your orchestrator agent!**

1. Go to the Orchestrate UI:
- Log in to itz-watsonx-035
- Navigate: Resource List > AI / Machine Learning > Watson Orchestrate-itz
- Click Launch Watsonx Orchestrate

![resources](./images/resource%20list.png)
![launch](./images/launch.png)
![chat](./images/chat_page.png)

2. Go to **Build > Agent Builder**
3. Search for your Mortgage Agent (the display name from your orchestrator agent),
4. Start a chat from the right hand side.

**Recommended conversation flow:**

1. *"What are my mortgage options?"*
2. *"Yes"*
3. *"What is the difference between fixed and variable?"*
4. *"What is LTV?"*
5. *"How much can I borrow?"*
6. *"My income is 87k"*
7. *"Yes"*
8. *"The first one"*
9. *"Tuesday at 12"*
10. *"Sorry, I meant Tuesday at 11:30"*

---

## ✅ You’re all set!

You've now configured your development environment, customized your tools and agents, and launched a working Orchestrate experience with both custom and prebuilt agents.

Let the automation begin! ⚙️🤖

