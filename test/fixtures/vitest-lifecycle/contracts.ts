import { resource } from '@dlenroc/test-provision'

export const account = resource<{ mode: 'timeout' | 'recover' | 'conditional' | 'expected' | 'repeat' | 'hang' }, { attempt: number }>('account')
