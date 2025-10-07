# Configuración DNS para Solvaktech

## Para evitar advertencias de Gmail y mejorar la autenticación

### 1. SPF Record
Agregar este registro TXT en tu DNS:
```
TXT: v=spf1 include:amazonses.com ~all
```

### 2. DKIM (Recomendado)
En AWS SES Console:
1. Ve a "Verified identities"
2. Selecciona tu dominio
3. Ve a "DKIM" tab
4. Habilita DKIM
5. Copia los registros CNAME que te proporcione
6. Agrégarlos a tu DNS

### 3. DMARC (Opcional pero recomendado)
Agregar este registro TXT:
```
TXT: v=DMARC1; p=quarantine; rua=mailto:dmarc@solvaktech.com
```

### 4. Verificar Dominio Completo (Recomendado)
En AWS SES:
1. Ve a "Verified identities"
2. Click "Create identity"
3. Selecciona "Domain"
4. Ingresa: solvaktech.com
5. Sigue las instrucciones de verificación

## Beneficios:
- ✅ Elimina advertencias de Gmail
- ✅ Mejora la deliverabilidad
- ✅ Emails más profesionales
- ✅ Mejor reputación del dominio
