-- CreateTable
CREATE TABLE "Despesa" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "descricao" TEXT NOT NULL,
    "valor" DECIMAL NOT NULL,
    "forma_pagamento" TEXT NOT NULL,
    "data_despesa" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);
