import type { SurveyFormData } from "./types";
import { LIKERT_OPTIONS, RATING_OPTIONS, SATISFACTION_OPTIONS } from "./types";

export const SEED_FORMS: SurveyFormData[] = [
  {
    title: "Student Players Questionnaire",
    slug: "student-players",
    description:
      "Impact assessment questionnaire for football academy players at ES Sumba (2023–2026).",
    intro:
      "Dear Participant, you are invited to participate in this assessment of the Football Academy supported by AMBASADORS GROUP RWANDA Ltd at ES Sumba. The purpose of this questionnaire is to understand the impact of the academy on students' football skills, academic performance, personal development, and well-being. Your responses will be kept confidential and used only for this assessment. Participation is voluntary.",
    targetAudience: "Football Academy Players",
    sections: [
      {
        id: "meta",
        title: "Questionnaire Details",
        questions: [
          { id: "date", type: "text", label: "Date", required: true },
          {
            id: "questionnaire_no",
            type: "text",
            label: "Questionnaire No.",
            required: true,
          },
          { id: "interviewer", type: "text", label: "Interviewer", required: true },
        ],
      },
      {
        id: "section-a",
        title: "Section A: Background Information",
        questions: [
          { id: "age", type: "number", label: "Age (years)", required: true },
          {
            id: "gender",
            type: "radio",
            label: "Gender",
            options: ["Male", "Female"],
            required: true,
          },
          {
            id: "class_form",
            type: "radio",
            label: "Class/Form",
            options: ["S1", "S2", "S3", "S4", "S5", "S6"],
            required: true,
          },
          {
            id: "membership_duration",
            type: "radio",
            label: "How long have you been a member of the Football Academy?",
            options: [
              "Less than 1 year",
              "1 year",
              "2 years",
              "3 years",
              "More than 3 years",
            ],
            required: true,
          },
          {
            id: "training_frequency",
            type: "radio",
            label: "How often do you attend football training?",
            options: [
              "Once a week",
              "Twice a week",
              "Three times a week",
              "More than three times a week",
            ],
            required: true,
          },
        ],
      },
      {
        id: "section-b",
        title: "Section B: Participation in the Football Academy",
        questions: [
          {
            id: "join_reasons",
            type: "checkbox",
            label: "Why did you join the Football Academy? (Tick all that apply)",
            options: [
              "To improve football skills",
              "Interest in football",
              "Physical fitness",
              "Opportunity to compete",
              "Scholarship opportunities",
              "To make friends",
              "Other",
            ],
            required: true,
          },
          {
            id: "join_reasons_other",
            type: "text",
            label: "If Other, please specify",
          },
          {
            id: "attendance_regularity",
            type: "radio",
            label: "How regularly do you attend training sessions?",
            options: ["Always", "Often", "Sometimes", "Rarely", "Never"],
            required: true,
          },
        ],
      },
      {
        id: "section-c",
        title: "Section C: Impact on Football Skills",
        questions: [
          {
            id: "football_skills_likert",
            type: "likert",
            label: "Since joining the academy, how would you rate the improvement in your football skills?",
            statements: [
              "My football skills have improved.",
              "My fitness level has improved.",
              "I understand football tactics better.",
              "My teamwork has improved.",
              "My discipline during training has improved.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
        ],
      },
      {
        id: "section-d",
        title: "Section D: Academic and Personal Development",
        questions: [
          {
            id: "academic_likert",
            type: "likert",
            label: "Please indicate your level of agreement with the following statements.",
            statements: [
              "Participation in the academy has motivated me to attend school regularly.",
              "My academic performance has improved.",
              "I manage my time better between sports and studies.",
              "My self-confidence has increased.",
              "I have developed leadership skills.",
              "I respect others more than before.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
        ],
      },
      {
        id: "section-e",
        title: "Section E: Coaching and Training Environment",
        questions: [
          {
            id: "coaching_satisfaction",
            type: "satisfaction",
            label: "How satisfied are you with the following?",
            statements: [
              "Coaching quality",
              "Training schedule",
              "Football equipment",
              "Playing field",
              "Safety during training",
            ],
            options: SATISFACTION_OPTIONS,
            required: true,
          },
        ],
      },
      {
        id: "section-f",
        title: "Section F: Challenges",
        questions: [
          {
            id: "challenges",
            type: "checkbox",
            label:
              "What challenges have you experienced while participating in the Football Academy?",
            options: [
              "Lack of equipment",
              "Inadequate training time",
              "Academic workload",
              "Injuries",
              "Transport difficulties",
              "Family responsibilities",
              "Other",
            ],
          },
          {
            id: "challenges_other",
            type: "text",
            label: "If Other, please specify",
          },
        ],
      },
      {
        id: "section-g",
        title: "Section G: Overall Impact",
        questions: [
          {
            id: "overall_impact",
            type: "rating",
            label:
              "Overall, how would you rate the impact of the Football Academy on your life?",
            options: RATING_OPTIONS,
            required: true,
          },
          {
            id: "would_recommend",
            type: "yesno",
            label: "Would you recommend the Football Academy to other students?",
            required: true,
          },
          {
            id: "recommend_explanation",
            type: "textarea",
            label: "Please explain your answer",
          },
          {
            id: "greatest_benefit",
            type: "textarea",
            label:
              "What has been the greatest benefit of participating in the Football Academy?",
          },
          {
            id: "improvements",
            type: "textarea",
            label: "What improvements would you recommend for the Football Academy?",
          },
          {
            id: "additional_comments",
            type: "textarea",
            label:
              "Is there anything else you would like to share about your experience in the Football Academy?",
          },
        ],
      },
    ],
  },
  {
    title: "Parent/Guardian Questionnaire",
    slug: "parent-guardian",
    description:
      "Impact assessment questionnaire for parents and guardians of football academy players.",
    intro:
      "Dear Parent/Guardian, you are invited to participate in an assessment of the Football Academy supported by AMBASADORS GROUP RWANDA Ltd at ES Sumba, Nyamagabe District. The purpose of this questionnaire is to gather your views on how participation in the academy has influenced your child's football development, education, behavior, and overall well-being. Your responses will be treated with strict confidentiality and will be used only for this assessment. Participation is voluntary.",
    targetAudience: "Parents/Guardians",
    sections: [
      {
        id: "meta",
        title: "Questionnaire Details",
        questions: [
          {
            id: "questionnaire_no",
            type: "text",
            label: "Questionnaire No.",
            required: true,
          },
          { id: "date", type: "text", label: "Date", required: true },
          { id: "interviewer", type: "text", label: "Interviewer", required: true },
        ],
      },
      {
        id: "section-a",
        title: "Section A: Background Information",
        questions: [
          {
            id: "gender",
            type: "radio",
            label: "Gender",
            options: ["Male", "Female"],
            required: true,
          },
          {
            id: "age_range",
            type: "radio",
            label: "Age",
            options: [
              "Below 30 years",
              "30–39 years",
              "40–49 years",
              "50 years and above",
            ],
            required: true,
          },
          {
            id: "relationship",
            type: "radio",
            label: "Relationship to the student",
            options: ["Father", "Mother", "Guardian", "Other"],
            required: true,
          },
          {
            id: "relationship_other",
            type: "text",
            label: "If Other, please specify",
          },
          {
            id: "child_membership",
            type: "radio",
            label: "How long has your child participated in the Football Academy?",
            options: [
              "Less than 1 year",
              "1 year",
              "2 years",
              "3 years",
              "More than 3 years",
            ],
            required: true,
          },
        ],
      },
      {
        id: "section-b",
        title: "Section B: Perceived Impact of the Football Academy",
        questions: [
          {
            id: "perceived_impact",
            type: "likert",
            label: "Please indicate your level of agreement with the following statements.",
            statements: [
              "My child's football skills have improved.",
              "My child's physical fitness has improved.",
              "My child is more disciplined than before joining the academy.",
              "My child's self-confidence has increased.",
              "My child demonstrates better teamwork and cooperation.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
        ],
      },
      {
        id: "section-c",
        title: "Section C: Academic and Social Outcomes",
        questions: [
          {
            id: "academic_outcomes",
            type: "likert",
            label: "Please indicate your level of agreement with the following statements.",
            statements: [
              "Participation in the academy has encouraged regular school attendance.",
              "My child's academic performance has improved.",
              "My child manages time well between studies and football.",
              "My child has developed respect for others and good behavior.",
              "The academy has contributed positively to my child's personal development.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
        ],
      },
      {
        id: "section-d",
        title: "Section D: Satisfaction with the Football Academy",
        questions: [
          {
            id: "satisfaction",
            type: "satisfaction",
            label:
              "How satisfied are you with the following aspects of the Football Academy?",
            statements: [
              "Coaching and mentorship",
              "Communication between the academy and parents",
              "Safety of students during training and competitions",
              "Availability of sports equipment",
              "Overall management of the academy",
            ],
            options: SATISFACTION_OPTIONS,
            required: true,
          },
        ],
      },
      {
        id: "section-e",
        title: "Section E: Challenges",
        questions: [
          {
            id: "challenges",
            type: "checkbox",
            label:
              "What challenges has your child experienced while participating in the Football Academy? (Tick all that apply)",
            options: [
              "Lack of sports equipment",
              "Limited training time",
              "Balancing academics and sports",
              "Injuries",
              "Transport challenges",
              "Financial constraints",
              "No major challenges",
              "Other",
            ],
          },
          {
            id: "challenges_other",
            type: "text",
            label: "If Other, please specify",
          },
        ],
      },
      {
        id: "section-f",
        title: "Section F: Overall Assessment",
        questions: [
          {
            id: "overall_impact",
            type: "rating",
            label:
              "Overall, how would you rate the impact of the Football Academy on your child?",
            options: RATING_OPTIONS,
            required: true,
          },
          {
            id: "would_encourage",
            type: "yesno",
            label:
              "Would you encourage other parents to enroll their children in the Football Academy?",
            required: true,
          },
          {
            id: "encourage_explanation",
            type: "textarea",
            label: "Please explain your answer",
          },
          {
            id: "greatest_benefit",
            type: "textarea",
            label:
              "In your opinion, what has been the greatest benefit of the Football Academy for your child?",
          },
          {
            id: "improvements",
            type: "textarea",
            label:
              "What improvements would you recommend to strengthen the Football Academy?",
          },
          {
            id: "additional_comments",
            type: "textarea",
            label: "Do you have any additional comments or suggestions?",
          },
        ],
      },
    ],
  },
  {
    title: "Coach Interview Guide",
    slug: "coach-interview",
    description:
      "Structured interview guide for football academy coaches at ES Sumba.",
    intro:
      "Good morning/afternoon. Thank you for agreeing to participate in this interview. The purpose of this discussion is to assess the impact of the Football Academy supported by AMBASADORS GROUP RWANDA Ltd at ES Sumba from 2023 to 2026. Your views will help us understand the academy's achievements, challenges, and opportunities for improvement. The information you provide will be treated confidentially and used only for this assessment. Participation is voluntary, and you may choose not to answer any question.",
    targetAudience: "Coaches",
    sections: [
      {
        id: "meta",
        title: "Interview Details",
        questions: [
          { id: "interview_no", type: "text", label: "Interview No.", required: true },
          { id: "date", type: "text", label: "Date", required: true },
          { id: "interviewer", type: "text", label: "Interviewer", required: true },
        ],
      },
      {
        id: "section-a",
        title: "Section A: Background Information",
        questions: [
          {
            id: "position",
            type: "text",
            label: "What is your current position in the Football Academy?",
            required: true,
          },
          {
            id: "coaching_duration",
            type: "textarea",
            label: "How long have you served as a coach in the academy?",
            required: true,
          },
          {
            id: "qualifications",
            type: "textarea",
            label: "What coaching qualifications or certifications do you hold?",
          },
          {
            id: "responsibilities",
            type: "textarea",
            label: "What are your main responsibilities within the academy?",
            required: true,
          },
        ],
      },
      {
        id: "section-b",
        title: "Section B: Academy Implementation",
        questions: [
          {
            id: "objectives",
            type: "textarea",
            label: "Can you describe the main objectives of the Football Academy?",
            required: true,
          },
          {
            id: "training_activities",
            type: "textarea",
            label: "What types of training activities are conducted regularly?",
            required: true,
          },
          {
            id: "training_frequency",
            type: "textarea",
            label: "How often are training sessions held?",
            required: true,
          },
          {
            id: "agr_support",
            type: "textarea",
            label:
              "What support has AMBASADORS GROUP RWANDA Ltd provided to the academy since 2023?",
            required: true,
          },
          {
            id: "support_adequacy",
            type: "textarea",
            label: "How adequate has this support been in meeting the academy's needs?",
            required: true,
          },
        ],
      },
      {
        id: "section-c",
        title: "Section C: Impact on Players",
        questions: [
          {
            id: "skill_changes",
            type: "textarea",
            label:
              "What changes have you observed in players' football skills since joining the academy?",
            required: true,
          },
          {
            id: "discipline_changes",
            type: "textarea",
            label:
              "How has the academy influenced players' discipline, teamwork, leadership, and confidence?",
            required: true,
          },
          {
            id: "academic_changes",
            type: "textarea",
            label:
              "Have you observed any changes in players' school attendance or academic performance? Please explain.",
            required: true,
          },
          {
            id: "player_progression",
            type: "textarea",
            label:
              "Have any players progressed to district, regional, national teams, or professional clubs? If yes, please provide examples.",
          },
          {
            id: "achievements",
            type: "textarea",
            label: "What achievements has the academy recorded between 2023 and 2026?",
            required: true,
          },
        ],
      },
      {
        id: "section-d",
        title: "Section D: Coaching Environment",
        questions: [
          {
            id: "facilities",
            type: "textarea",
            label:
              "Are the available football facilities and equipment adequate? Why or why not?",
            required: true,
          },
          {
            id: "player_commitment",
            type: "textarea",
            label: "How would you assess the level of commitment of players?",
            required: true,
          },
          {
            id: "stakeholder_support",
            type: "textarea",
            label:
              "How supportive are parents and school management toward the academy?",
            required: true,
          },
          {
            id: "communication",
            type: "textarea",
            label:
              "How effective is communication between coaches, school management, parents, and AMBASADORS GROUP RWANDA Ltd?",
            required: true,
          },
        ],
      },
      {
        id: "section-e",
        title: "Section E: Challenges",
        questions: [
          {
            id: "major_challenges",
            type: "textarea",
            label:
              "What major challenges have you encountered while coaching in the academy?",
            required: true,
          },
          {
            id: "challenge_impact",
            type: "textarea",
            label:
              "How have these challenges affected training and player development?",
          },
          {
            id: "mitigation_strategies",
            type: "textarea",
            label: "What strategies have been used to address these challenges?",
          },
        ],
      },
      {
        id: "section-f",
        title: "Section F: Sustainability",
        questions: [
          {
            id: "sustainability",
            type: "textarea",
            label:
              "In your opinion, is the Football Academy sustainable beyond the current support? Please explain.",
            required: true,
          },
          {
            id: "additional_resources",
            type: "textarea",
            label:
              "What additional resources or support are needed to ensure the academy's long-term success?",
          },
          {
            id: "stakeholder_roles",
            type: "textarea",
            label:
              "What role should the school, parents, the community, and other stakeholders play in sustaining the academy?",
          },
        ],
      },
      {
        id: "section-g",
        title: "Section G: Lessons Learned and Recommendations",
        questions: [
          {
            id: "greatest_successes",
            type: "textarea",
            label: "What have been the academy's greatest successes since 2023?",
            required: true,
          },
          {
            id: "lessons_learned",
            type: "textarea",
            label: "What lessons have been learned during implementation?",
            required: true,
          },
          {
            id: "recommendations",
            type: "textarea",
            label:
              "What recommendations would you make to improve the Football Academy in the future?",
            required: true,
          },
          {
            id: "additional_comments",
            type: "textarea",
            label:
              "Is there anything else you would like to add regarding the impact of the Football Academy?",
          },
        ],
      },
    ],
  },
  {
    title: "Key Informant Interview — Spiritual Leader",
    slug: "spiritual-leader-interview",
    description:
      "Interview guide for the spiritual leader/chaplain supporting football academy players.",
    intro:
      "Good morning/afternoon. Thank you for taking the time to participate in this interview. The purpose of this discussion is to assess the impact of the Football Academy supported by AMBASADORS GROUP RWANDA Ltd at ES Sumba, Nyamagabe District, from 2023 to 2026. As the person responsible for the spiritual development of the players, your insights are important in understanding how the academy has influenced their values, character, and overall well-being. Your participation is voluntary. The information you provide will be treated confidentially and used solely for the purposes of this assessment.",
    targetAudience: "Spiritual Leader / Chaplain",
    sections: [
      {
        id: "meta",
        title: "Interview Details",
        questions: [
          { id: "interview_no", type: "text", label: "Interview No.", required: true },
          { id: "date", type: "text", label: "Date", required: true },
          {
            id: "name_position",
            type: "text",
            label: "Name/Position",
            required: true,
          },
          { id: "interviewer", type: "text", label: "Interviewer", required: true },
        ],
      },
      {
        id: "section-a",
        title: "Section A: Background Information",
        questions: [
          {
            id: "role_description",
            type: "textarea",
            label:
              "Please describe your role in supporting the spiritual life of the Football Academy players.",
            required: true,
          },
          {
            id: "role_duration",
            type: "textarea",
            label: "How long have you served in this role?",
            required: true,
          },
          {
            id: "interaction_frequency",
            type: "textarea",
            label: "How often do you interact with the players?",
            required: true,
          },
        ],
      },
      {
        id: "section-b",
        title: "Section B: Spiritual Development",
        questions: [
          {
            id: "spiritual_activities",
            type: "textarea",
            label: "What spiritual or faith-based activities are organized for players?",
            required: true,
          },
          {
            id: "participation_level",
            type: "textarea",
            label: "How actively do players participate in these activities?",
            required: true,
          },
          {
            id: "spiritual_growth",
            type: "textarea",
            label:
              "In your opinion, how has the Football Academy contributed to the spiritual growth of the players?",
            required: true,
          },
          {
            id: "behavior_changes",
            type: "textarea",
            label:
              "Have you observed changes in players' attitudes, values, or moral behavior since they joined the academy? Please provide examples.",
            required: true,
          },
        ],
      },
      {
        id: "section-c",
        title: "Section C: Character and Personal Development",
        questions: [
          {
            id: "character_areas",
            type: "textarea",
            label:
              "How has the academy influenced players in discipline, respect, honesty, teamwork, leadership, responsibility, and self-control?",
            required: true,
          },
          {
            id: "relationship_changes",
            type: "textarea",
            label:
              "Have you observed changes in players' relationships with their families, teachers, peers, or the wider community? Please explain.",
          },
          {
            id: "spiritual_guidance_cases",
            type: "textarea",
            label:
              "Have you encountered cases where spiritual guidance helped players overcome personal or social challenges? If yes, please share examples while maintaining confidentiality.",
          },
        ],
      },
      {
        id: "section-d",
        title: "Section D: Collaboration and Support",
        questions: [
          {
            id: "collaboration",
            type: "textarea",
            label:
              "How do you collaborate with coaches, school administrators, and parents in supporting the holistic development of the players?",
            required: true,
          },
          {
            id: "spiritual_attention",
            type: "textarea",
            label:
              "In your opinion, is sufficient attention given to the spiritual and moral development of players alongside football training?",
            required: true,
          },
          {
            id: "agr_holistic_support",
            type: "textarea",
            label:
              "What support has AMBASADORS GROUP RWANDA Ltd provided, directly or indirectly, to promote players' holistic development?",
          },
        ],
      },
      {
        id: "section-e",
        title: "Section E: Challenges",
        questions: [
          {
            id: "spiritual_challenges",
            type: "textarea",
            label:
              "What challenges do you face in providing spiritual guidance to the players?",
            required: true,
          },
          {
            id: "challenge_effects",
            type: "textarea",
            label: "How do these challenges affect your work?",
          },
          {
            id: "strengthening_measures",
            type: "textarea",
            label:
              "What measures could be taken to strengthen spiritual and moral support for the players?",
          },
        ],
      },
      {
        id: "section-f",
        title: "Section F: Sustainability and Recommendations",
        questions: [
          {
            id: "holistic_contributions",
            type: "textarea",
            label:
              "What aspects of the academy have contributed most to the holistic development of the players?",
            required: true,
          },
          {
            id: "lessons_learned",
            type: "textarea",
            label:
              "What lessons have you learned during your involvement with the academy?",
            required: true,
          },
          {
            id: "recommendations",
            type: "textarea",
            label:
              "What recommendations would you make to strengthen the spiritual, moral, and personal development of players in the future?",
            required: true,
          },
          {
            id: "additional_comments",
            type: "textarea",
            label:
              "Is there anything else you would like to share regarding the impact of the Football Academy on the lives of the players?",
          },
        ],
      },
    ],
  },
  {
    title: "Local Leaders Questionnaire",
    slug: "local-leaders",
    description:
      "Assessment questionnaire for local leaders on the Football Academy's impact on students and the surrounding community.",
    intro:
      "Dear Respondent, you are invited to participate in this assessment of the Football Academy supported by AMBASADORS GROUP RWANDA Ltd at ES Sumba. The purpose of this questionnaire is to assess the impact of the academy on students' football skills, academic performance, personal development, discipline, and overall well-being, as well as its contribution to the local community. Your responses will be treated with strict confidentiality and used solely for this assessment. Participation is voluntary, and there are no right or wrong answers. Please answer honestly based on your observations and experiences.",
    targetAudience: "Local Leaders",
    sections: [
      {
        id: "section-a",
        title: "Section A: Respondent Information",
        questions: [
          {
            id: "position_title",
            type: "text",
            label: "Position/Title",
            required: true,
          },
          {
            id: "location",
            type: "text",
            label: "Village/Cell/Sector",
            required: true,
          },
          {
            id: "gender",
            type: "radio",
            label: "Gender",
            options: ["Male", "Female"],
            required: true,
          },
          {
            id: "community_service_years",
            type: "radio",
            label: "Years serving in the community",
            options: ["Less than 2 years", "2–5 years", "More than 5 years"],
            required: true,
          },
        ],
      },
      {
        id: "section-b",
        title: "Section B: Awareness of the Football Academy",
        questions: [
          {
            id: "academy_awareness",
            type: "yesno",
            label: "Are you aware of the Football Academy at ES Sumba?",
            required: true,
          },
          {
            id: "awareness_source",
            type: "checkbox",
            label: "How did you learn about the academy?",
            options: [
              "School",
              "Community meetings",
              "Parents",
              "Students",
              "Other",
            ],
            required: true,
          },
          {
            id: "awareness_source_other",
            type: "text",
            label: "If Other, please specify",
          },
          {
            id: "activity_familiarity",
            type: "radio",
            label: "How familiar are you with the academy's activities?",
            options: [
              "Very familiar",
              "Familiar",
              "Somewhat familiar",
              "Not familiar",
            ],
            required: true,
          },
        ],
      },
      {
        id: "section-c",
        title: "Section C: Impact on Students",
        questions: [
          {
            id: "student_impact",
            type: "likert",
            label:
              "Please indicate your level of agreement with the following statements.",
            statements: [
              "The academy has improved students' football skills.",
              "Students demonstrate greater discipline because of the academy.",
              "The academy encourages teamwork and cooperation among students.",
              "Students participating in the academy show increased self-confidence.",
              "The academy promotes respect and good behavior.",
              "The academy motivates students to stay in school.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
        ],
      },
      {
        id: "section-d",
        title: "Section D: Impact on the Community",
        questions: [
          {
            id: "community_impact",
            type: "likert",
            label:
              "Please indicate your level of agreement with the following statements.",
            statements: [
              "The Football Academy has positively influenced the community.",
              "The academy has strengthened relationships between the school and the community.",
              "The academy keeps young people engaged in positive activities.",
              "The academy contributes to reducing youth delinquency.",
              "Community members support the Football Academy.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
        ],
      },
      {
        id: "section-e",
        title: "Section E: Support and Sustainability",
        questions: [
          {
            id: "should_continue",
            type: "radio",
            label: "Do you believe the Football Academy should continue?",
            options: ["Yes", "No", "Not sure"],
            required: true,
          },
          {
            id: "support_to_strengthen",
            type: "checkbox",
            label:
              "What type of support should be strengthened? (Tick all that apply)",
            options: [
              "Sports equipment",
              "Financial support",
              "Coaching and training",
              "Community involvement",
              "Infrastructure",
              "Other",
            ],
            required: true,
          },
          {
            id: "support_to_strengthen_other",
            type: "text",
            label: "If Other, please specify",
          },
          {
            id: "overall_contribution",
            type: "radio",
            label:
              "How would you rate the overall contribution of the Football Academy to ES Sumba and the surrounding community?",
            options: ["Excellent", "Very Good", "Good", "Fair", "Poor"],
            required: true,
          },
        ],
      },
      {
        id: "section-f",
        title: "Section F: Open-Ended Questions",
        questions: [
          {
            id: "greatest_benefits",
            type: "textarea",
            label:
              "What are the greatest benefits of the Football Academy to students and the community?",
            required: true,
          },
          {
            id: "observed_challenges",
            type: "textarea",
            label:
              "What challenges have you observed regarding the Football Academy?",
            required: true,
          },
          {
            id: "recommendations",
            type: "textarea",
            label:
              "What recommendations would you make to improve the Football Academy?",
            required: true,
          },
          {
            id: "additional_comments",
            type: "textarea",
            label:
              "Is there anything else you would like to share regarding the Football Academy?",
          },
        ],
      },
    ],
  },
  {
    title: "AMBASADORS GROUP RWANDA Leaders Questionnaire",
    slug: "agr-leaders",
    description:
      "Assessment questionnaire for AMBASADORS GROUP RWANDA Ltd leaders on implementation, impact, partnerships, and sustainability.",
    intro:
      "Dear Respondent, you are invited to participate in this assessment of the Football Academy supported by AMBASADORS GROUP RWANDA Ltd at ES Sumba. The purpose is to assess the academy's impact on students and evaluate its planning, implementation, management, and sustainability from the perspective of AMBASADORS GROUP RWANDA Ltd leadership. Your responses will be treated with strict confidentiality and used solely for this assessment. Participation is voluntary, and there are no right or wrong answers.",
    targetAudience: "AMBASADORS GROUP RWANDA Ltd Leaders",
    sections: [
      {
        id: "section-a",
        title: "Section A: Respondent Information",
        questions: [
          {
            id: "position",
            type: "text",
            label: "Position in AMBASADORS GROUP RWANDA Ltd",
            required: true,
          },
          {
            id: "involvement_years",
            type: "radio",
            label: "Years involved with the Football Academy",
            options: ["Less than 1 year", "1–2 years", "More than 2 years"],
            required: true,
          },
          {
            id: "primary_responsibility",
            type: "radio",
            label: "Primary responsibility",
            options: [
              "Management",
              "Technical/Coaching",
              "Administration",
              "Monitoring and Evaluation",
              "Other",
            ],
            required: true,
          },
          {
            id: "primary_responsibility_other",
            type: "text",
            label: "If Other, please specify",
          },
        ],
      },
      {
        id: "section-b",
        title: "Section B: Program Planning and Implementation",
        questions: [
          {
            id: "planning_implementation",
            type: "likert",
            label:
              "Please indicate your level of agreement with the following statements.",
            statements: [
              "The objectives of the Football Academy are clearly defined.",
              "Activities are implemented according to the planned schedule.",
              "Adequate resources are available to support program implementation.",
              "The academy is effectively managed and coordinated.",
              "Communication among stakeholders is effective.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
        ],
      },
      {
        id: "section-c",
        title: "Section C: Impact on Students",
        questions: [
          {
            id: "student_impact",
            type: "likert",
            label:
              "Please indicate your level of agreement with the following statements.",
            statements: [
              "The academy has significantly improved students' football skills.",
              "Students demonstrate improved discipline and responsibility.",
              "Participation has positively influenced students' academic performance.",
              "Students have developed leadership and teamwork skills.",
              "The academy promotes healthy lifestyles and student well-being.",
              "Students are more motivated to pursue education and sports.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
        ],
      },
      {
        id: "section-d",
        title: "Section D: Partnerships and Community Engagement",
        questions: [
          {
            id: "partnerships",
            type: "likert",
            label:
              "Please indicate your level of agreement with the following statements.",
            statements: [
              "The partnership with ES Sumba has been successful.",
              "Parents actively support the Football Academy.",
              "Local leaders support academy activities.",
              "The Football Academy has positively impacted the surrounding community.",
              "Collaboration with stakeholders is effective.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
        ],
      },
      {
        id: "section-e",
        title: "Section E: Challenges and Sustainability",
        questions: [
          {
            id: "implementation_challenges",
            type: "checkbox",
            label:
              "Which challenges affect the implementation of the Football Academy? (Tick all that apply)",
            options: [
              "Limited funding",
              "Inadequate sports equipment",
              "Limited training facilities",
              "Low parental involvement",
              "Student attendance",
              "Human resource limitations",
              "Other",
            ],
            required: true,
          },
          {
            id: "implementation_challenges_other",
            type: "text",
            label: "If Other, please specify",
          },
          {
            id: "resource_sufficiency",
            type: "radio",
            label:
              "The current resources are sufficient to sustain the Football Academy.",
            options: LIKERT_OPTIONS,
            required: true,
          },
          {
            id: "additional_support",
            type: "checkbox",
            label: "What additional support is most needed?",
            options: [
              "Financial support",
              "Sports equipment",
              "Coach development",
              "Infrastructure",
              "Monitoring and evaluation",
              "Partnerships",
              "Other",
            ],
            required: true,
          },
          {
            id: "additional_support_other",
            type: "text",
            label: "If Other, please specify",
          },
        ],
      },
      {
        id: "section-f",
        title: "Section F: Overall Assessment",
        questions: [
          {
            id: "overall_success",
            type: "radio",
            label:
              "How would you rate the overall success of the Football Academy?",
            options: ["Excellent", "Very Good", "Good", "Fair", "Poor"],
            required: true,
          },
          {
            id: "objectives_achievement",
            type: "radio",
            label:
              "To what extent has the Football Academy achieved its objectives?",
            options: [
              "Very High Extent",
              "High Extent",
              "Moderate Extent",
              "Low Extent",
              "Very Low Extent",
            ],
            required: true,
          },
        ],
      },
      {
        id: "section-g",
        title: "Section G: Open-Ended Questions",
        questions: [
          {
            id: "greatest_achievements",
            type: "textarea",
            label: "What are the Football Academy's greatest achievements?",
            required: true,
          },
          {
            id: "major_challenges",
            type: "textarea",
            label: "What major challenges has the program experienced?",
            required: true,
          },
          {
            id: "recommendations",
            type: "textarea",
            label:
              "What recommendations would you make to improve the Football Academy?",
            required: true,
          },
          {
            id: "sustainability",
            type: "textarea",
            label:
              "How can AMBASADORS GROUP RWANDA Ltd strengthen the sustainability and long-term impact of the Football Academy?",
            required: true,
          },
          {
            id: "additional_comments",
            type: "textarea",
            label:
              "Please provide any additional comments regarding the Football Academy.",
          },
        ],
      },
    ],
  },
  {
    title: "Graduate Questionnaire",
    slug: "graduate-questionnaire",
    description:
      "Impact assessment for Ambassadors Group Football Academy Program graduates covering football skills, academics, personal development, and career outcomes.",
    intro:
      "Dear Graduate, we are conducting this questionnaire to understand the impact of the Ambassadors Group Football Academy Program on graduates' football skills, academic performance, personal development, career opportunities, and overall well-being. Your experience as a graduate is very important in helping us evaluate the achievements of the program and identify areas for improvement. Your responses will be treated confidentially and used only for program assessment and development. Participation is voluntary. Please answer the questions honestly based on your experience.",
    targetAudience: "Graduates",
    sections: [
      {
        id: "section-a",
        title: "Section A: General Information",
        questions: [
          {
            id: "gender",
            type: "radio",
            label: "Gender",
            options: ["Male", "Female", "Prefer not to say"],
            required: true,
          },
          {
            id: "age",
            type: "number",
            label: "Age",
            required: true,
          },
          {
            id: "year_joined",
            type: "text",
            label: "Year you joined the program",
            required: true,
          },
          {
            id: "year_completed",
            type: "text",
            label: "Year you completed the program",
            required: true,
          },
          {
            id: "school_institution",
            type: "text",
            label: "School/Institution attended during the program",
            required: true,
          },
          {
            id: "current_status",
            type: "radio",
            label: "Current status",
            options: [
              "Student",
              "Employed",
              "Self-employed",
              "Football player",
              "Football coach",
              "Looking for employment",
              "Other",
            ],
            required: true,
          },
          {
            id: "current_status_other",
            type: "text",
            label: "If Other, please specify",
          },
        ],
      },
      {
        id: "section-b",
        title: "Section B: Football Skills and Development",
        questions: [
          {
            id: "football_skills",
            type: "likert",
            label: "Please rate the following statements.",
            statements: [
              "The program improved my technical football skills.",
              "The program improved my tactical understanding of football.",
              "The program improved my physical fitness and conditioning.",
              "The program improved my ability to work as part of a team.",
              "The program increased my confidence as a football player.",
              "The program helped me understand discipline in sport.",
              "I became more motivated to continue developing my football career.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
          {
            id: "skills_improved_most",
            type: "textarea",
            label:
              "Which football skills improved the most because of the program?",
            required: true,
          },
          {
            id: "competitive_opportunities",
            type: "yesno",
            label:
              "Did participation in the program provide you with opportunities to play competitive football?",
            required: true,
          },
          {
            id: "competitive_opportunities_explain",
            type: "textarea",
            label: "If yes, please explain",
          },
        ],
      },
      {
        id: "section-c",
        title: "Section C: Academic Development",
        questions: [
          {
            id: "academic_development",
            type: "likert",
            label: "Please rate the following statements.",
            statements: [
              "The program helped me improve my academic discipline.",
              "The program encouraged me to balance football and education.",
              "My participation in the program positively influenced my school attendance.",
              "My participation in the program positively influenced my academic performance.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
          {
            id: "academic_benefits",
            type: "textarea",
            label:
              "What academic benefits did you gain from participating in the program?",
            required: true,
          },
        ],
      },
      {
        id: "section-d",
        title: "Section D: Personal Development",
        questions: [
          {
            id: "personal_development",
            type: "likert",
            label: "Please rate the following.",
            statements: [
              "I developed greater self-confidence.",
              "I improved my communication skills.",
              "I developed leadership skills.",
              "I learned how to manage my time effectively.",
              "I developed greater discipline and responsibility.",
              "I learned how to respect others and work with different people.",
              "The program helped me set goals for my future.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
        ],
      },
      {
        id: "section-e",
        title: "Section E: Spiritual Life",
        questions: [
          {
            id: "spiritual_life",
            type: "likert",
            label:
              "Please rate the following statements about spiritual life.",
            statements: [
              "The program encouraged me to grow in my faith and spiritual life.",
              "The program helped me develop a stronger relationship with God.",
              "The program encouraged me to pray and reflect on my life and purpose.",
              "The program helped me understand the importance of faith when facing challenges and difficulties.",
              "The program encouraged me to live according to positive spiritual and moral values.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
        ],
      },
      {
        id: "section-f",
        title: "Section F: Relationship with Parents and Guardians",
        questions: [
          {
            id: "parent_relationship",
            type: "likert",
            label: "Please rate the following statements.",
            statements: [
              "The program helped me develop a better relationship with my parents or guardians.",
              "Since joining the program, I communicate more openly with my parents or guardians.",
              "The program taught me to respect and appreciate my parents or guardians more.",
              "The program helped me become more responsible toward my family.",
              "My parents or guardians became more supportive of my education and football development.",
              "The program helped me learn how to handle disagreements with my parents or guardians in a respectful way.",
              "I became more willing to listen to advice and guidance from my parents or guardians.",
              "My parents or guardians have noticed positive changes in my behavior since participating in the program.",
              "The program encouraged me to contribute positively to my family and household.",
              "My relationship with my parents or guardians has improved as a result of my participation in the program.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
          {
            id: "school_fees_years",
            type: "text",
            label: "How many years does the Company pay school fees for you?",
            required: true,
          },
          {
            id: "sponsorship_future",
            type: "textarea",
            label:
              "Does the sponsorship you get contribute toward your future?",
            required: true,
          },
          {
            id: "sponsorship_parents",
            type: "textarea",
            label:
              "How does the sponsorship contribute positively to your parents?",
            required: true,
          },
          {
            id: "received_jesus",
            type: "textarea",
            label:
              "Did you receive Jesus as your king and savior? If yes, explain",
          },
          {
            id: "overall_impact",
            type: "rating",
            label:
              "How would you rate the overall impact of the program on your life?",
            options: RATING_OPTIONS,
            required: true,
          },
          {
            id: "most_valuable",
            type: "textarea",
            label: "What was the most valuable aspect of the program for you?",
            required: true,
          },
          {
            id: "challenges",
            type: "textarea",
            label:
              "What challenges did you experience while participating in the program?",
            required: true,
          },
          {
            id: "improvements",
            type: "textarea",
            label:
              "What should be improved in the program for future participants?",
            required: true,
          },
          {
            id: "would_recommend",
            type: "radio",
            label:
              "Would you recommend the Ambassadors Group Football Academy Program to other young people?",
            options: ["Yes", "No", "Maybe"],
            required: true,
          },
          {
            id: "recommend_why",
            type: "textarea",
            label: "Why?",
            required: true,
          },
        ],
      },
      {
        id: "section-h",
        title: "Section H: Graduate Feedback",
        questions: [
          {
            id: "memorable_experience",
            type: "textarea",
            label: "What is your most memorable experience from the program?",
            required: true,
          },
          {
            id: "life_changes",
            type: "textarea",
            label: "In what ways has the program changed your life?",
            required: true,
          },
          {
            id: "additional_support",
            type: "textarea",
            label:
              "What additional support would you like to receive from Ambassadors Group as a graduate?",
          },
          {
            id: "additional_comments",
            type: "textarea",
            label: "Please provide any additional comments or recommendations",
          },
        ],
      },
    ],
  },
  {
    title: "Questionnaire for Professional Players",
    slug: "professional-players",
    description:
      "Assessment of the contribution of Ambassadors Academy to players' professional football careers.",
    intro:
      "The purpose of this questionnaire is to understand how the Ambassadors Football Academy contributed to the development and professional careers of players who have progressed to professional football. Please answer honestly based on your experience at the Academy.",
    targetAudience: "Professional Players",
    sections: [
      {
        id: "section-a",
        title: "Background and Academy Experience",
        questions: [
          {
            id: "time_at_academy",
            type: "radio",
            label: "How long did you spend at Ambassadors Academy?",
            options: [
              "Less than 1 year",
              "1–2 years",
              "3–4 years",
              "More than 4 years",
            ],
            required: true,
          },
          {
            id: "professional_preparation",
            type: "radio",
            label:
              "To what extent did Ambassadors Academy prepare you for a professional football career?",
            options: [
              "Very much",
              "Much",
              "Moderately",
              "Little",
              "Not at all",
            ],
            required: true,
          },
          {
            id: "technical_skills",
            type: "textarea",
            label:
              "How did the Academy contribute to improving your technical football skills?",
            required: true,
          },
          {
            id: "tactical_understanding",
            type: "textarea",
            label:
              "How did the Academy contribute to improving your tactical understanding and decision-making in football?",
            required: true,
          },
          {
            id: "adapt_to_professional",
            type: "radio",
            label:
              "Did the training and coaching at Ambassadors Academy help you adapt to the demands of professional football?",
            options: LIKERT_OPTIONS,
            required: true,
          },
          {
            id: "physical_fitness",
            type: "textarea",
            label:
              "How did the Academy contribute to your physical fitness and preparation for professional football?",
            required: true,
          },
          {
            id: "soft_skills",
            type: "radio",
            label:
              "Besides football skills, did the Academy help you develop discipline, confidence, teamwork, leadership, and responsibility?",
            options: LIKERT_OPTIONS,
            required: true,
          },
          {
            id: "education_personal",
            type: "textarea",
            label:
              "How did the Academy support your education and personal development while pursuing football?",
            required: true,
          },
          {
            id: "most_important_lesson",
            type: "textarea",
            label:
              "What is the most important thing you learned at Ambassadors Academy that has helped you in your professional career?",
            required: true,
          },
          {
            id: "recommendations",
            type: "textarea",
            label:
              "What recommendations would you give to Ambassadors Academy to better prepare young players for professional football?",
            required: true,
          },
        ],
      },
    ],
  },
  {
    title: "FERWAFA Evaluation Questionnaire",
    slug: "ferwafa-evaluation",
    description:
      "FERWAFA assessment of the contribution of Ambassadors Football Academy to football development in Rwanda.",
    intro:
      "The purpose of this questionnaire is to obtain FERWAFA's assessment of the contribution of Ambassadors Football Academy to football development in Rwanda. The information collected will be used to evaluate the Academy's impact and identify areas for improvement. Please tick the most appropriate response. For open-ended questions, provide brief comments where applicable.",
    targetAudience: "FERWAFA",
    sections: [
      {
        id: "section-a",
        title: "Section A: General Information",
        questions: [
          {
            id: "position_department",
            type: "text",
            label: "Position/Department at FERWAFA",
            required: true,
          },
          {
            id: "familiarity",
            type: "radio",
            label:
              "How familiar are you with the activities of Ambassadors Football Academy?",
            options: [
              "Very familiar",
              "Familiar",
              "Somewhat familiar",
              "Not familiar",
            ],
            required: true,
          },
        ],
      },
      {
        id: "section-b",
        title: "Section B: Evaluation of the Academy",
        questions: [
          {
            id: "academy_evaluation",
            type: "likert",
            label: "Please rate the following statements.",
            statements: [
              "Ambassadors Academy makes a significant contribution to youth football development in Rwanda.",
              "The Academy contributes effectively to the development of players' technical skills.",
              "The Academy improves players' tactical understanding of football.",
              "The Academy contributes to the identification and development of young football talent.",
              "The quality of coaching provided by the Academy meets modern football development standards.",
              "The Academy contributes to improving the knowledge and skills of football coaches.",
              "The Academy successfully combines football training with education.",
              "The Academy contributes positively to players' discipline and character development.",
              "The Academy develops players' leadership, teamwork, and communication skills.",
              "The Academy contributes to the well-being and personal development of young players.",
              "The Academy contributes to strengthening the pathway from grassroots to higher-level football in Rwanda.",
              "The Academy's activities are aligned with Rwanda's football development priorities.",
            ],
            options: LIKERT_OPTIONS,
            required: true,
          },
        ],
      },
      {
        id: "section-c",
        title: "Section C: Partnership and Impact",
        questions: [
          {
            id: "cooperation_rating",
            type: "radio",
            label:
              "How would you rate the cooperation between FERWAFA and Ambassadors Academy?",
            options: ["Excellent", "Very Good", "Good", "Fair", "Poor"],
            required: true,
          },
          {
            id: "greatest_contribution_areas",
            type: "checkbox",
            label:
              "In which areas has Ambassadors Academy made the greatest contribution? (Select all that apply)",
            options: [
              "Youth player development",
              "Talent identification",
              "Coach development",
              "Grassroots football",
              "School football",
              "Girls' and women's football",
              "Player education",
              "Community development",
              "Other",
            ],
            required: true,
          },
          {
            id: "greatest_contribution_other",
            type: "text",
            label: "If Other, please specify",
          },
          {
            id: "player_progression",
            type: "radio",
            label:
              "Have you observed players from Ambassadors Academy progressing to higher levels of football?",
            options: ["Yes", "No", "Not sure"],
            required: true,
          },
          {
            id: "player_progression_example",
            type: "textarea",
            label: "If yes, please provide an example",
          },
        ],
      },
      {
        id: "section-d",
        title: "Section D: Overall Assessment",
        questions: [
          {
            id: "overall_contribution",
            type: "radio",
            label:
              "Overall, how would you rate the contribution of Ambassadors Academy to football development in Rwanda?",
            options: ["Excellent", "Very Good", "Good", "Fair", "Poor"],
            required: true,
          },
          {
            id: "improvement_areas",
            type: "textarea",
            label:
              "What are the main areas where Ambassadors Academy should improve or strengthen its program?",
            required: true,
          },
          {
            id: "recommendations",
            type: "textarea",
            label:
              "What recommendations would you give to FERWAFA and Ambassadors Academy to increase the Academy's contribution to football development in Rwanda?",
            required: true,
          },
        ],
      },
    ],
  },
];
