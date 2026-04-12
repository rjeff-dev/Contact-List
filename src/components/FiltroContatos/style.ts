import styled from 'styled-components'

type StyledProps = {
  $ativo?: boolean
}

export const UserProfile = styled.div<StyledProps>`
  display: flex;
  flex-direction: column;
  gap: 4px;

  padding: 12px 14px;
  border-radius: 12px;

  cursor: pointer;
  transition: 0.2s;

  background: ${({ $ativo }) =>
    $ativo ? 'rgba(0, 255, 255, 0.08)' : 'transparent'};

  border: 1px solid
    ${({ $ativo }) => ($ativo ? '#00ffff' : 'rgba(0, 255, 255, 0.2)')};

  &:hover {
    background: rgba(255, 255, 255, 0.05);
    border-color: #00ffff;
  }
`

export const UserName = styled.span<StyledProps>`
  font-size: 15px;
  font-weight: 600;

  color: ${({ $ativo }) => ($ativo ? '#ffffff' : '#e6ffff')};

  white-space: normal;
  word-break: break-word;
`

export const UserMeta = styled.span<StyledProps>`
  font-size: 12px;

  color: ${({ $ativo }) =>
    $ativo ? 'rgba(255, 214, 245, 0.9)' : 'rgba(255, 51, 204, 0.7)'};

  white-space: normal;
  word-break: break-word;
`
