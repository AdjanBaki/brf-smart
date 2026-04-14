export type RootStackParamList = {
  DemoLogin: undefined;
  MainTabs: undefined;
  MessageDetail: { messageId: string };
  NewCase: undefined;
  CaseDetail: { caseId: string };
  LaundryRules: undefined;
  MyBookings: undefined;
  InfoPages: undefined;
  NewMessage: undefined;
  NewNewsPost: { postId?: string } | undefined;
  NewsList: undefined;
  NewsDetail: { postId: string };
};

export type MainTabParamList = {
  Hem: undefined;
  Tvattstuga: undefined;
  Arenden: undefined;
  Meddelanden: undefined;
  Profil: undefined;
};
