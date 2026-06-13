import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class ApisetuGovPgimerApi implements ICredentialType {
        name = 'N8nDevApisetuGovPgimerApi';

        displayName = 'Apisetu Gov Pgimer API';

        icon: Icon = { light: 'file:../nodes/ApisetuGovPgimer/apisetu-gov-pgimer.svg', dark: 'file:../nodes/ApisetuGovPgimer/apisetu-gov-pgimer.dark.svg' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: 'https://apisetu.gov.in/pgimer/v3',
                        required: true,
                        placeholder: 'https://apisetu.gov.in/pgimer/v3',
                        description: 'The base URL of your Apisetu Gov Pgimer API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                'X-APISETU-APIKEY': '={{$credentials.apiKey}}',
                        },
                },
        };


}
