import { useState, useEffect, useRef } from "react";

// Declare global variables for Orchestrate
declare global {
  interface Window {
    wxOConfiguration: any;
    wxoLoader: any;
  }
}

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export const useAgent = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isChatInitialized, setIsChatInitialized] = useState(false);
  const webChatInstanceRef = useRef<any>(null);

  const onChatLoad = async (instance: any) => {
    webChatInstanceRef.current = instance;

    instance.on("chat:ready", (event: any, instance: any) => {
      console.log("chat:ready", event);
    });
    instance.on("receive", (event: any) => {
      console.log("userDefinedResponse event");
      console.log("userDefinedResponse event", event?.message?.content[0].text);
      console.log(instance);
    });
    await wait(3000);
    instance.send({ input: { text: "What are my mortgage options?" } });
  };

  const initializeWatsonAssistant = () => {
    window.wxOConfiguration = {
      orchestrationID: process.env.NEXT_PUBLIC_WATSONX_ORCHESTRATION_ID,
      hostURL: process.env.NEXT_PUBLIC_WATSONX_HOST_URL,
      showLauncher: false,
      crn: process.env.NEXT_PUBLIC_WATSONX_CRN,
      deploymentPlatform: "ibmcloud",
      chatOptions: {
        agentId: process.env.NEXT_PUBLIC_WATSONX_AGENT_ID,
        agentEnvironmentId: process.env.NEXT_PUBLIC_WATSONX_AGENT_ENV_ID,
        onLoad: onChatLoad,
      },
      layout: {
        form: "custom",
        customElement: document.getElementById("watson-chat-content"),
        showOrchestrateHeader: false, // Hide default header
      },
    };
    // Load Watson script
    const script = document.createElement("script");
    script.src = `${process.env.NEXT_PUBLIC_WATSONX_HOST_URL}/wxochat/wxoLoader.js?embed=true`;
    script.addEventListener("load", function () {
      if (window.wxoLoader) {
        window.wxoLoader.init();
      }
    });
    document.head.appendChild(script);
  };

  useEffect(() => {
    if (isChatOpen && !isChatInitialized) {
      initializeWatsonAssistant();
      setIsChatInitialized(true);
    }
  }, [isChatOpen, isChatInitialized]);

  return {
    isChatOpen,
    setIsChatOpen,
  };
};
