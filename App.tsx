import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { StepIndicator } from './components/StepIndicator';
import { CustomAlert } from './components/CustomAlert';
import { Step1Rules } from './screens/Step1Rules';
import { Step2Participant } from './screens/Step2Participant';
import { Step3ProjectInfo } from './screens/Step3ProjectInfo';
import { Step4Details } from './screens/Step4Details';
import { Step5Submission } from './screens/Step5Submission';
import { ParticipantsScreen } from './screens/ParticipantsScreen';
import { SuccessScreen } from './screens/SuccessScreen';
import { RulesScreen } from './screens/RulesScreen';
import { AppView, WizardStep, ParticipantData } from './types';
import { supabase } from './supabaseClient';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.PARTICIPANTS);
  const [currentStep, setCurrentStep] = useState<WizardStep>(WizardStep.RULES);
  const [alertMessage, setAlertMessage] = useState<string | null>(null);
  
  const [formData, setFormData] = useState<ParticipantData>({
    name: '',
    email: '',
    appName: '',
    photo: null,
    appType: '',
    mobileDeployment: '',
    isResponsive: '',
    niche: '',
    whyNiche: '',
    specificPain: '',
    whyPainExists: '',
    currentSolution: '',
    differentiator: '',
    essentialFeatures: '',
    targetAudience: '',
    problem: '',
    solution: '',
    businessRules: '',
    authType: '',
    aiTech: '',
    aiTechnologies: [],
    mvpLink: '',
    agreedToTerms: false
  });

  const handleNavigate = (view: AppView) => {
    setCurrentView(view);
    // Reset wizard if leaving
    if (view === AppView.PARTICIPANTS) {
      setCurrentStep(WizardStep.RULES);
    }
  };

  const updateFormData = (field: keyof ParticipantData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const showAlert = (message: string) => {
    setAlertMessage(message);
  };

  const validateStep = (step: WizardStep): boolean => {
    switch (step) {
      case WizardStep.PARTICIPANT:
        if (!formData.name.trim()) {
          showAlert('🎯 Vamos ser sinceros, sei que você consegue! Mas precisa preencher seu nome para continuar.');
          return false;
        }
        if (!formData.email.trim()) {
          showAlert('📧 Quase lá! Só falta o e-mail para podermos entrar em contato com você.');
          return false;
        }
        if (!formData.appName.trim()) {
          showAlert('💡 Todo grande projeto precisa de um nome! Qual será o nome do seu app?');
          return false;
        }
        break;

      case WizardStep.PROJECT_INFO:
        if (!formData.appType) {
          showAlert('🚀 Vamos ser sinceros, sei que você consegue! Mas precisa nos dizer se seu app é Web, Mobile ou Ambos.');
          return false;
        }
        if ((formData.appType === 'Mobile' || formData.appType === 'Ambos') && !formData.mobileDeployment) {
          showAlert('📱 Falta pouco! Como você pretende disponibilizar o app mobile?');
          return false;
        }
        if (!formData.isResponsive) {
          showAlert('📐 Quase lá! Seu app será responsivo?');
          return false;
        }
        if (!formData.niche.trim()) {
          showAlert('🎯 Qual nicho seu app atende? Essa informação é importante!');
          return false;
        }
        if (!formData.whyNiche.trim()) {
          showAlert('💭 Por que você escolheu esse nicho? Queremos saber sua motivação!');
          return false;
        }
        if (!formData.specificPain.trim()) {
          showAlert('🔍 Qual dor específica seu app resolve? Esse é o coração do seu projeto!');
          return false;
        }
        if (!formData.whyPainExists.trim()) {
          showAlert('🤔 Por que essa dor existe? Entender a origem é fundamental!');
          return false;
        }
        if (!formData.currentSolution.trim()) {
          showAlert('💡 Como os usuários lidam com essa dor hoje? Conte pra gente!');
          return false;
        }
        if (!formData.differentiator.trim()) {
          showAlert('⭐ O que torna sua solução diferente? Mostre seu diferencial!');
          return false;
        }
        if (!formData.essentialFeatures.trim()) {
          showAlert('🛠️ Quais funcionalidades são essenciais? Liste as principais!');
          return false;
        }
        if (!formData.targetAudience.trim()) {
          showAlert('👥 Quem é seu público-alvo? Precisamos saber para quem você está construindo!');
          return false;
        }
        if (!formData.solution.trim()) {
          showAlert('✨ Descreva sua solução! Como seu app resolve o problema?');
          return false;
        }
        break;

      case WizardStep.DETAILS:
        if (!formData.aiTechnologies || formData.aiTechnologies.length === 0) {
          showAlert('🤖 Vamos ser sinceros, sei que você consegue! Mas precisa selecionar pelo menos uma tecnologia de IA que você está usando.');
          return false;
        }
        if (!formData.businessRules.trim()) {
          showAlert('📋 Quase lá! Descreva as regras de negócio principais do seu app.');
          return false;
        }
        break;

      case WizardStep.SUBMISSION:
        if (!formData.agreedToTerms) {
          showAlert('📝 Você precisa concordar com os termos para finalizar a inscrição.');
          return false;
        }
        break;
    }
    return true;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      if (currentStep < WizardStep.SUBMISSION) {
        setCurrentStep(prev => prev + 1);
      }
    }
  };

  const prevStep = () => {
    if (currentStep > WizardStep.RULES) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = async () => {
    if (!formData.agreedToTerms) {
      alert("Você deve concordar com os termos para finalizar.");
      return;
    }

    console.log('Iniciando submissão...', formData);

    try {
      // Upload da foto se existir
      let photoUrl = null;
      if (formData.photo) {
        console.log('Fazendo upload da foto:', formData.photo.name);
        const fileExt = formData.photo.name.split('.').pop();
        const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`;
        
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('participant-photos')
          .upload(fileName, formData.photo, {
            cacheControl: '3600',
            upsert: false
          });

        if (uploadError) {
          console.error('Erro ao fazer upload da foto:', uploadError);
          alert(`Erro ao fazer upload da foto: ${uploadError.message}`);
          // Continua mesmo com erro no upload da foto
        } else {
          console.log('Upload realizado com sucesso:', uploadData);
          const { data: { publicUrl } } = supabase.storage
            .from('participant-photos')
            .getPublicUrl(fileName);
          photoUrl = publicUrl;
          console.log('URL pública da foto:', photoUrl);
        }
      } else {
        console.log('Nenhuma foto para fazer upload');
      }

      // Capturar assinatura do canvas
      let signatureData = null;
      const canvas = document.querySelector('canvas');
      if (canvas) {
        signatureData = canvas.toDataURL('image/png');
        console.log('Assinatura capturada');
      }

      // Salvar dados do participante
      console.log('Salvando dados no banco...');
      const participantData = {
        // Etapa 2
        name: formData.name,
        email: formData.email,
        app_name: formData.appName,
        photo_url: photoUrl,
        // Etapa 3
        app_type: formData.appType,
        mobile_deployment: formData.mobileDeployment,
        is_responsive: formData.isResponsive,
        niche: formData.niche,
        why_niche: formData.whyNiche,
        specific_pain: formData.specificPain,
        why_pain_exists: formData.whyPainExists,
        current_solution: formData.currentSolution,
        differentiator: formData.differentiator,
        essential_features: formData.essentialFeatures,
        target_audience: formData.targetAudience,
        problem: formData.specificPain, // Usando specificPain como problem
        solution: formData.solution,
        // Etapa 4
        ai_technologies: formData.aiTechnologies,
        business_rules: formData.businessRules,
        // Etapa 5
        auth_type: formData.authType,
        mvp_link: formData.mvpLink,
        signature_data: signatureData,
        agreed_to_terms: formData.agreedToTerms,
        created_at: new Date().toISOString()
      };

      console.log('Dados a serem salvos:', participantData);

      const { data, error } = await supabase
        .from('participants')
        .insert([participantData])
        .select();

      if (error) {
        console.error('Erro ao salvar inscrição:', error);
        showAlert(`❌ Ops! Algo deu errado ao salvar sua inscrição. ${error.message}`);
        return;
      }

      console.log('Inscrição salva com sucesso:', data);
      setCurrentView(AppView.SUCCESS);
    } catch (error: any) {
      console.error('Erro inesperado:', error);
      showAlert(`❌ Erro ao processar inscrição: ${error.message || 'Erro desconhecido'}`);
    }
  };

  const renderWizardStep = () => {
    switch (currentStep) {
      case WizardStep.RULES:
        return <Step1Rules onNext={nextStep} />;
      case WizardStep.PARTICIPANT:
        return <Step2Participant data={formData} onChange={updateFormData} onNext={nextStep} onPrev={prevStep} />;
      case WizardStep.PROJECT_INFO:
        return <Step3ProjectInfo data={formData} onChange={updateFormData} onNext={nextStep} onPrev={prevStep} />;
      case WizardStep.DETAILS:
        return <Step4Details data={formData} onChange={updateFormData} onNext={nextStep} onPrev={prevStep} />;
      case WizardStep.SUBMISSION:
        return <Step5Submission data={formData} onChange={updateFormData} onSubmit={handleSubmit} onPrev={prevStep} />;
      default:
        return null;
    }
  };

  return (
    <>
      {alertMessage && (
        <CustomAlert 
          message={alertMessage} 
          onClose={() => setAlertMessage(null)} 
        />
      )}
      <Layout onNavigate={handleNavigate} currentView={currentView}>
      {currentView === AppView.WIZARD && (
        <div className="flex flex-col w-full">
          <StepIndicator currentStep={currentStep} />
          <div className="mt-8 p-4">
            {renderWizardStep()}
          </div>
        </div>
      )}

      {currentView === AppView.PARTICIPANTS && (
        <ParticipantsScreen />
      )}

      {currentView === AppView.SUCCESS && (
        <SuccessScreen 
          onBackToHome={() => handleNavigate(AppView.PARTICIPANTS)} 
          userName={formData.name}
        />
      )}

      {currentView === AppView.RULES && (
        <RulesScreen />
      )}
    </Layout>
    </>
  );
};

export default App;