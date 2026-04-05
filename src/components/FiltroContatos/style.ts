import styled from 'styled-components'

type StyledProps = {
  ativo?: boolean
}

export const UserProfile = styled.div<StyledProps>`
  position: relative; /* ✅ NECESSÁRIO */

  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;

  border-radius: 12px;
  cursor: pointer;

  transition: all 0.2s ease;

  background: ${({ ativo }) =>
    ativo ? 'rgba(0, 255, 255, 0.08)' : 'transparent'};

  border: 1px solid
    ${({ ativo }) => (ativo ? '#00ffff' : 'rgba(0, 255, 255, 0.2)')};

  /* 🔥 AQUI entra o before */
  ${({ ativo }) =>
    ativo &&
    `
    &::before {
      content: '';
      position: absolute;
      left: 0;
      top: 8px;
      bottom: 8px;
      width: 3px;
      border-radius: 4px;
      background: #00ffff;
    }
  `}

  &:hover {
    background: rgba(255, 255, 255, 0.04);
    border-color: #00ffff;
    transform: translateX(4px);
  }
`

export const Avatar = styled.img`
  width: 42px;
  height: 42px;
  border-radius: 50%;
  object-fit: cover;

  border: 2px solid rgba(0, 255, 255, 0.4);
`

export const UserInfo = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow: hidden;
`

export const UserName = styled.span<StyledProps>`
  font-size: 15px;
  font-weight: 600;

  color: ${({ ativo }) => (ativo ? '#ffffff' : '#e6ffff')};

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`

export const UserMeta = styled.span<StyledProps>`
  font-size: 12px;

  color: ${({ ativo }) =>
    ativo ? 'rgba(255, 214, 245, 0.9)' : 'rgba(255, 51, 204, 0.7)'};

  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`
