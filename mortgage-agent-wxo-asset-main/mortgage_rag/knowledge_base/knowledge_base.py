from ibm_watsonx_orchestrate.agent_builder.knowledge_bases.knowledge_base import KnowledgeBase

knowledge_base = KnowledgeBase(
   name="mortgage_kb",
   description="General information about mortgages",
   documents=[ 
       "Knowledge_base_docs/First_Time_Buyer_Mortgage_Guide.pdf",
       "Knowledge_base_docs/fixed-rate-mortgage.pdf",
       "Knowledge_base_docs/Frequently_Asked_Questions.pdf",
       "Knowledge_base_docs/Green_Home_Reward.pdf",
       "Knowledge_base_docs/tracker-mortgage.pdf",
       "Knowledge_base_docs/UK_Mortgages_Detailed_Guide.pdf",
    ]
)